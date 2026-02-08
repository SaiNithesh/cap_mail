/**
 * 
 * Helper Service to Send Email using SAPCF Mailer
 * 
*/

const LOG = cds.log('SEND_MAIL');
const SapCfMailer = require("sap-cf-mailer").default;

const transporter = new SapCfMailer("EMAIL_SMTP");

/* Start - Trigger Email Service */
async function sendEmail(oPayload) {
    try {
        LOG.info(transporter)   
        const result = await transporter.sendMail(oPayload);
       
        return {
            status: 200,
            emailResponse: result
        };
    } catch (error) {
        LOG.error('Error while performing POST Email Service: ', JSON.stringify(error));
        return {
            status: 400,
            code: error.code,
            message: error?.message,
            stack: error?.stack,
            statusText: error.command,
            serviceInfo: "Error while performing POST Email Service"
        }
    }
}

module.exports = {
    sendEmail
}