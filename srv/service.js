const LCAPApplicationService = require('@sap/low-code-event-handler');
const sendDataMail = require('./code/sendDataMail-logic');

class capMailService extends LCAPApplicationService {
  async init() {

    this.on("sendDataMail", async request => {
      return sendDataMail(request);
    });

    return super.init()
  }
}

module.exports = { capMailService }