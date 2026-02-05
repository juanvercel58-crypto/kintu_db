import { MCW_API_PASSWORD, MCW_SHOP_ID, MCW_PUBLIC_KEY, URL_PAYMENT, MCW_HMAC } from "../config.js";
import { checkHash } from "../helpers/checking.js";
import { addBook } from "../services/book.service.js";

export const home = async (req, res) => {
    return res.status(200).json({ok: true, message: 'Servidor Node.js - Mi Cuenta Web en funcionamiento sin frontend'})
}

export const formToken = async (req, res) => {

    const { experience_id, fullname, travel_date, number_of_people, total_price, currency } = req.body;

    try {
        
        if (!experience_id || !fullname || !travel_date || !number_of_people || !total_price || !currency) return res.status(404).json({ok: false, message: 'No llegaron los datos necesarios.', error: 'NOT_FOUND', code: 404});
        
        const booking = await addBook(req.body);
        
        // Encabezado Basic con concatenación de "usuario:contraseña" en base64
        //const auth = 'Basic ' + btoa(USERNAME + ':' + PASSWORD);
        const auth = 'Basic ' + Buffer
            .from(`${MCW_SHOP_ID}:${MCW_API_PASSWORD}`)
            .toString('base64');

        const total = total_price * number_of_people;

        const data = {
            "amount": total * 100,
            "currency": currency,
            "orderId": booking.id,
            "customer": {
                "billingDetails": {
                    "firstName": booking.fullname
                }
            }
        }

        const response = await fetch(URL_PAYMENT, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                'Authorization': auth
            },
            body: JSON.stringify(data)
        })

        const result = await response.json();

        if (result.status !== 'SUCCESS') {
            console.error('Payment error:', result);
            return res.status(502).json({
                ok: false,
                message: 'Error al generar el formToken',
                gateway: result,
            });
        }
        
        return res.status(201).json({ok:true, message: 'Listo', error: '', code: 200, formToken: result.answer.formToken, publicKey: MCW_PUBLIC_KEY, bookingId: booking.id})

    } catch (error) {
        return res.status(500).json({ok:false, message: error.message, error: error, code: 500})
    }

}

export const apiValidate = async (req, res) => {
    try {
        
        if (Object.keys(req.body).length === 0) throw new Error("No se recibio la información");
            const validate = checkHash(req.body, MCW_HMAC);
            return res.status(200).json({ok: true, message: 'Se valido correctamente', validate, error: '', code: 200})

    } catch (error) {
        return res.status(500).json({ok: false, message: error.message, error: error, code: 500})
    }
}

export const ipn = async (req, res) => {
    try {

        if (Object.keys(req.body).length === 0) throw new Error('No post data received!');

        // Validación de firma en IPN
        if (!checkHash(req.body, MCW_API_PASSWORD)) throw new Error('Invalid signature');

        const answer = JSON.parse(req.body['kr-answer']);
        const transaction = answer['transactions'][0];

        //Verificar orderStatus: PAID / UNPAID
        const orderStatus = answer['orderStatus'];
        const orderId = answer['orderDetails']['orderId'];
        const transactionUuid = transaction['uuid'];

        console.log(orderStatus);
        console.log(orderId);
        console.log(transactionUuid);

        res.status(200).json({ok: true, message: `OK! OrderStatus is ${orderStatus}`, error: '', code: 200});

    } catch (error) {
        return res.status(500).json({ok: false, message: error.message, error: error, code: 500})
    }
}