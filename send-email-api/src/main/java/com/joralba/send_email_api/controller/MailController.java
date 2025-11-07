package com.joralba.send_email_api.controller;

import com.joralba.send_email_api.ContactForm;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MailController {
    private final JavaMailSender mailSender;

    public MailController(JavaMailSender mailSender){
        this.mailSender = mailSender;
    }

    @PostMapping("/send-mail")
    public String sendMail(@RequestBody ContactForm form){
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo("abedul.efimera@gmail.com");
        message.setSubject("Nuevo mensaje de " + form.nombreCompleto());
        message.setText("Mensaje: "+ form.mensaje()+ "\nEmail: "+form.email());
        mailSender.send(message);
        return "Mail enviado exitosamente!!";
    }
}
