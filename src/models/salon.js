const mongoose = require('mongoose');

const salonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },  
    city: {
        type: String,
        required: true
    },
    area: {
        type: String,
        required: true
    },
        Eyebrow: {
          type: "String",
          required: true
        },
        Haircut: {
          type: "String",
          required: true
        },
        Facial: {
          type: "String",
          required: true
        },
        Hair_Spa: {
          type: "String",
          required: true
        },
        Bridal_makeup: {
          type: "String",
          required: true
        },
        Manicure: {
          type: "String",
          required: true
        },
        Body_scrub: {
          type: "String",
          required: true
        },
        Waxing: {
          type: "String",
          required: true
        },
        Skin_Treatment: {
          type: "String",
          required: true
        },
        Eyelash_Extensions: {
          type: "String",
          required: true
        },
        Eyebrow_Shaping: {
          type: "String",
          required: true
        },
        Bridal_Hair: {
          type: "String",
          required: true
        },
        Hair_colour: {
          type: "String",
          required: true
        },
        Hair_extension: {
          type: "String",
          required: true
        },
        Pedicure: {
          type: "String",
          required: true
        },
        Medicure: {
          type: "String",
          required: true
        },
        Perms: {
          type: "String",
          required: true
        },
        Hair_Treatment: {
          type: "String",
          required: true
        },
        Massage_Therapy: {
          type: "String",
          required: true
        },
        Deep_Cleansing_Facial: {
          type: "String",
          required: true
        },
        Nail_Art: {
          type: "String",
          required: true
        },
        Blowout: {
          type: "String",
          required: true
        },
        Threading: {
          type: "String",
          required: true
        },
        Lash_Lift: {
          type: "String",
          required: true
        },
        Keratin_Treatment: {
          type: "String",
          required: true
        },
        Balayage: {
          type: "String",
          required: true
        },
        Acrylic_Nails: {
          type: "String",
          required: true
        },
        Body_Massage: {
          type: "String",
          required: true
        },
        Aromatherapy: {
          type: "String",
          required: true
        },
        Hot_Stone_Massage: {
          type: "String",
          required: true
        }
      
      
  
});

const Salon = mongoose.model('Salon', salonSchema);

module.exports = Salon;
