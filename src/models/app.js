const express = require('express');
const path = require('path');
const app = express();
require('../db/conn');
const hbs = require('hbs');
const Register = require('../models/registers');
const Appointment = require('../models/appointment');
const Contact = require('../models/contact');
const Salon = require('../models/salon');

const port = process.env.PORT || 1000;

const staticPath = path.join(__dirname,'../../public')
const templatePath = path.join(__dirname,'../../templates/views')
const partialsPath = path.join(__dirname,'../../templates/partials')
const assetsPath = path.join(__dirname, '../../templates/assets');

app.use('/assets', express.static(assetsPath));

app.use(express.json());
app.use(express.urlencoded({extended : false}));


//app.use(express.static(staticPath))
app.set("view engine", "hbs");
app.set("views", templatePath);
//hbs.registerPartials(partialsPath);

app.get('/', (req, res)=>{
    res.render("index");
})



app.get('/register', (req, res)=>{
    res.render("register");
})
app.post('/register', async(req, res)=>{
    try{

        const password= req.body.password;
        const conpassword= req.body.confirmpassword;

        if(password === conpassword){

            const registerCustomer = new Register({
                name: req.body.name,
                email: req.body.email,
                phoneno : req.body.phoneno,
                password : password,
                confirmpassword : conpassword    
            });

            const response = await registerCustomer.save();
            console.log('Data saved Successfully');
            res.status(201).render('login', {message : "Register SuccessFully"});

        }else{
            res.status(400).render('register', { message: "Passwords do not match!" });
        }

       
    }
    catch(error){
        res.status(400).send(error);
    }
})

app.get('/services', (req, res)=>{
    res.render("services");
})
app.post('/services', (req, res)=>{
    try {
        const { city, area } = req.body;

        // Logic to save city and area to variables (assuming they are global for simplicity)
        global.city = city;
        global.area = area;

       // console.log("City:", city);
       // console.log("Area:", area);

        res.status(201).redirect('/selectsalon');
    } catch (error) {
        res.status(400).send(error);
    }
})

app.get('/login', (req, res)=>{
    res.render("login");
})


app.post('/login', async (req, res) => {
    try {

        const email= req.body.email;
        const password = req.body.password;
       // console.log(email);
       // console.log(password);
        const useremail = await Register.findOne({email:email});

        if(useremail.password === password){
            //console.log( "login successfully!");
            res.status(201).render('services')
        }
        else{
            console.log("Password are not matched.")
            res.status(400).render('login', { message: "Email id or Password are not matched." });
        }
    
    } catch (error) {
        console.log("email are not matched.");
        res.status(400).render('login', { message: "Email id or Password are not matched." });
    }
});

app.get('/appointment', (req, res)=>{
    res.render("appointment");
})

app.post('/appointment', async (req, res) => {
    try {
        const appointment = new Appointment({
            salon: req.body.salon,
            name: req.body.name,
            email: req.body.email,
            contact: req.body.contact,
            services: req.body.services,
            date: req.body.date,
            time: req.body.time
        });

        await appointment.save();
       // console.log('Appointment booked successfully');
        res.status(201).render('services', { message: "Appointment booked successfully!" });
    } catch (error) {
        res.status(400).render('appointment', { message: error.message });
    }
});


app.get('/about', (req, res)=>{
    res.render("about");
})
app.get('/logout', (req, res)=>{
    res.render("index");
})
app.get('/contact', (req, res)=>{
    res.render("contact");
})
app.post('/contact', async (req, res) => {
    try {
        
        const contact = new Contact({
            name: req.body.name,
            email: req.body.email,
            message : req.body.message
        });

        await contact.save();
        console.log('message send successfully');
        res.status(201).render('services', { message: "message send successfully!" });
    } catch (error) {
        res.status(400).render('contact', { message: error.message });
    }
});
app.get('/selectsalon', async (req, res) => {
    try {
        const salons = await Salon.find({ city: global.city, area: global.area });
        res.render('selectsalon', { salons });
    } catch (error) {
        res.status(500).send(error);
    }
});

app.get('/prices', async (req, res) => {
    try {
        const salonId = req.query.id; // Get salon ID from query parameter
        const salon = await Salon.findById(salonId);

        if (!salon) {
            return res.status(404).render('error', { message: "Salon not found" });
        }

        res.render('prices', { salon });
    } catch (error) {
        res.status(500).render('error', { message: error.message });
    }
});
app.get('/salons', async (req, res) => {
    try {
        const salons = await Salon.find({});
        res.json(salons);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch salons' });
    }
});

app.get('/addsalon', (req, res)=>{
    res.render("addsalon");
})

app.post('/addsalon', async(req, res) => {

    try {
    const newSalon = new Salon({
        name: req.body.name,
        city: req.body.city,
        area: req.body.area,
        Eyebrow: req.body.Eyebrow,
        Haircut: req.body.Haircut,
        Facial: req.body.Facial,
        Hair_Spa: req.body.Hair_Spa,
        Bridal_makeup: req.body.Bridal_makeup,
        Manicure: req.body.Manicure,
        Body_scrub: req.body.Body_scrub,
        Waxing: req.body.Waxing,
        Skin_Treatment: req.body.Skin_Treatment,
        Eyelash_Extensions: req.body.Eyelash_Extensions,
        Eyebrow_Shaping: req.body.Eyebrow_Shaping,
        Bridal_Hair: req.body.Bridal_Hair,
        Hair_colour: req.body.Hair_colour,
        Hair_extension: req.body.Hair_extension,
        Pedicure: req.body.Pedicure,
        Medicure: req.body.Medicure,
        Perms: req.body.Perms,
        Hair_Treatment: req.body.Hair_Treatment,
        Massage_Therapy: req.body.Massage_Therapy,
        Deep_Cleansing_Facial: req.body.Deep_Cleansing_Facial,
        Nail_Art: req.body.Nail_Art,
        Blowout: req.body.Blowout,
        Threading: req.body.Threading,
        Lash_Lift: req.body.Lash_Lift,
        Keratin_Treatment: req.body.Keratin_Treatment,
        Balayage: req.body.Balayage,
        Acrylic_Nails: req.body.Acrylic_Nails,
        Body_Massage: req.body.Body_Massage,
        Aromatherapy: req.body.Aromatherapy,
        Hot_Stone_Massage: req.body.Hot_Stone_Massage
    });
    await newSalon.save();
    console.log('message send successfully');
    res.status(201).render('services', { message: "Salon add successfully!" });
} catch (error) {
    res.status(400).render('contact', { message: error.message });
}
});

app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
})
