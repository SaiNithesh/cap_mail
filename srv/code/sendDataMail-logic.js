/**
 * 
 * @On(event = { "sendDataMail" }, entity = "capMailService.sendDataMail")
 * @param {Object} request - User information, tenant-specific CDS model, headers and query parameters
*/

const LOG = cds.log('sendDataMail');
const emailSrvTemplate = require("./emailTemplate");
const emailSrv = require('./emailService');
const toEmailId = process.env.TO_EMAIL_ID;

module.exports = async function (request, res) {
    try {
        let req_data = request.data.data;
        
        LOG.info(req_data);

        let emailTemplate = await emailSrvTemplate.generateDetailsEmail_en(req_data);

        let toRecipients;
        if(toEmailId){
            toRecipients = toEmailId.split(',');
        } else {
            let errMsg = "Email ID not maintained to send E-mail";
            LOG.error(errMsg);
            request.reject({
                code: 400,
                message: errMsg,
                target: "",
                status: 400,
            }); 
        }

        const oPayload = {
            to: toRecipients,
            cc: "",
            subject: emailTemplate.emailSubject,
            html: emailTemplate.emailBody,
            attachments: []
        }

        let triggerEmail = await emailSrv.sendEmail(oPayload);
        if (triggerEmail.status >= 400 && triggerEmail.status <= 500) {
            LOG.error("Email Send Failed: ", JSON.stringify(triggerEmail))
            request.reject({
                status: triggerEmail.status,
                code: triggerEmail.code,
                message: triggerEmail.message,
                stack: triggerEmail.stack,
                statusText: triggerEmail.statusText                
            });
        }

        return triggerEmail;
    } catch (error) {
        LOG.error("Failed while performing sending Email ", JSON.stringify(error));
        
        const message = error.response?.data?.error?.message || error.message || 'An unexpected error occurred';
        request.reject({
            code: 500,
            message: message,
            details : error.response?.data?.error?.details,
            status: 500,
        });
    }
}