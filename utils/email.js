const {BrevoClient} = require('@getbrevo/brevo')

const client = new BrevoClient({
    apiKey:process.env.BREVO_API_KEY
})

const sendEmail = async(content)=>{
    try {
        const response = await client.transactionalEmails.sendTransacEmail({
            sender:{
                name : 'authentication',
                email: process.env.BREVO_EMAIL
            },
      subject: content.subject,
      htmlContent: content.htmlContent,
       
    to: [{
        name: content.name,
        email: content.email
    }]
    })
    console.log('Email sent successfully:',response.messageId)
} catch (error) {
        console.log('failed to Send email',error)
    }
}

module.exports = sendEmail