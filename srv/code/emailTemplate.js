/* Start - Generate Email Body */
async function generateDetailsEmail_en(data){
    let emailSubject = 'Email Details'

    let emailBody = `
        <!DOCTYPE html>
            <html>
            <head>
            <title>New Details</title>
            <style>
                body {
                    font-family: Trebuchet MS, sans-serif;
                    background-color: #f4f4f4;
                    padding: 20px;
                }
                .email-container {
                    background-color: #ffffff;
                    padding: 20px;
                    border-radius: 8px;
                    max-width: 600px;
                    margin: auto;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                h2 {
                    color: #333333;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 10px;
                }
                td {
                    padding: 8px 0;
                    border-bottom: 1px solid #eee;
                }
                .label {
                    font-weight: bold;
                    color: #555;
                    width: 40%;
                }
                .value {
                    color: #333;
                }
            </style>
            </head>
            <body>
            <div class="email-container">
                <p>Dear Team,</p>
                <p>Please find the New User Registrations below:</p>

                <h2>User Details</h2>
                <table>
                <tr><td class="label">Email:</td><td class="value">`+ (data.email) + `</td></tr>
                <tr><td class="label">Salutation:</td><td class="value">`+ (data.salutation) + `</td></tr>
                <tr><td class="label">Academic Title:</td><td class="value">`+ (data.academicTitle) + `</td></tr>
                <tr><td class="label">First Name:</td><td class="value">`+ (data.firstName) + `</td></tr>
                <tr><td class="label">Surname:</td><td class="value">`+ (data.surname) + `</td></tr>
                <tr><td class="label">Street:</td><td class="value">`+ (data.street) + `</td></tr>
                <tr><td class="label">House Number:</td><td class="value">`+ (data.houseNumber) + `</td></tr>
                <tr><td class="label">Postcode:</td><td class="value">`+ (data.postcode) + `</td></tr>
                <tr><td class="label">City:</td><td class="value">`+ (data.city) + `</td></tr>
                <tr><td class="label">Country:</td><td class="value">`+ (data.country) + `</td></tr>
                <tr><td class="label">Language:</td><td class="value">`+ (data.language) + `</td></tr>
                <tr><td class="label">Phone:</td><td class="value">`+ (data.phone) + `</td></tr>
                </table>
            </div>
            </body>
            </html>

        `;

    return {emailSubject : emailSubject, emailBody : emailBody };
}
/* End - Generate Email Body */

module.exports = {
    generateDetailsEmail_en
}