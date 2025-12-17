const mail = require('nodemailer');
//creamos el transport, el emdio el cual se manda lso mails
const transport = mail.createTransport({
    service: "gmail",
    auth:{
        user:'doappto@gmail.com',
        pass: process.env.PASSWORD_GMAIL
    },
});

enviarMail = async(email, subjectt, text) =>{
    
    
    const message = {
        from:'doappto@gmail.com',
        to: email,
        subject: subjectt,
        text: text   
    }
    
    result = await transport.sendMail(message);
    return result;
};


module.exports = {
    enviarMail
}
