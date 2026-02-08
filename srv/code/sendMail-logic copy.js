/**
 * 
 * @On(event = { "sendMail" }, entity = "capMailService.sendMail")
 * @param {Object} request - User information, tenant-specific CDS model, headers and query parameters
*/

const LOG = cds.log('SEND_MAIL');
const nodemailer = require("nodemailer");

module.exports = async function (request, res) {
    try {
        const transporter = nodemailer.createTransport({
            host: 'smtp.example.com', // Replace with your SMTP host
            port: 587,
            secure: false,
            auth: {
                user: 'your-email@example.com',
                pass: 'your-password'
            }
        });

        const mailOptions = {
            from: '"CAP App" <your-email@example.com>',
            to,
            subject,
            text: body
        };


        let emailRes = await transporter.sendMail(mailOptions);
        LOG.info(emailRes);
        return 'Email sent successfully';


    } catch (error) {
        LOG.error("Failed while performing getCustomerAccountById: ", JSON.stringify(error));

        const message = error.response?.data?.error?.message || error.message || 'An unexpected error occurred';
        request.reject({
            code: 500,
            message: message,
            target: error.response?.data?.error?.target,
            details: error.response?.data?.error?.details,
            status: 500,
        });
    }
}