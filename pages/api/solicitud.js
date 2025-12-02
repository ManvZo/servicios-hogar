import { PrismaClient } from '@prisma/client';
import nodemailer from 'nodemailer';
const prisma = new PrismaClient();

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end();
  const { name, phone, email, service, description } = req.body;
  if(!name || !phone || !service) return res.status(400).json({ message: 'Faltan campos' });
  try{
    const solicitud = await prisma.serviceRequest.create({ data: { name, phone, email, service, description } });
    // enviar email si SMTP configurado
    if(process.env.SMTP_HOST){
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: `"Soluciones Hogar" <${process.env.SMTP_USER}>`,
        to: email || process.env.BUSINESS_EMAIL,
        subject: 'Confirmación de solicitud',
        text: `Hola ${name}\nHemos recibido tu solicitud para: ${service}.\n\nDetalle: ${description || '-'}\n\nNos comunicamos pronto.`
      });
    }
    return res.status(201).json({ ok: true, solicitud });
  }catch(err){
    console.error(err); return res.status(500).json({ ok:false, error: 'error interno' });
  }
}
