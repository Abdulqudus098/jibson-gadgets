/* =========================================================
   Jibson — Store Information (Owner-editable)
   Update your exact street address, landmark, hours, phone,
   and Google Maps query/link below. Set `enabled: false`
   if you operate online-only with no walk-in store.
   ========================================================= */

window.JIBSON_STORE = {
  enabled: true,
  storeName: "Jibson Flagship Store",
  streetAddress: "Olaiya Shopping Complex, Behind Lagos Garage, along World Oil Filling Station, Ibadan",
  landmark: "Behind Lagos Garage, along World Oil Filling Station, Ibadan",
  phoneDisplay: "+234 810 770 8994",
  phoneHref: "tel:+2348107708994",
  whatsappHref:
    "https://wa.me/2348107708994?text=Hi%20Jibson%2C%20I%27d%20like%20directions%20or%20to%20confirm%20in-store%20stock.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Olaiya+Shopping+Complex+World+Oil+Filling+Station+Ibadan",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Olaiya%20Shopping%20Complex%20World%20Oil%20Filling%20Station%20Ibadan&t=&z=15&ie=UTF8&iwloc=&output=embed",

  // Opening hours (WAT / UTC+1)
  hours: [
    { days: "Monday – Friday", time: "9:00am – 7:00pm", openHour: 9, closeHour: 19, dayNums: [1, 2, 3, 4, 5] },
    { days: "Saturday", time: "10:00am – 6:00pm", openHour: 10, closeHour: 18, dayNums: [6] },
    { days: "Sunday", time: "Closed (online orders open 24/7)", openHour: null, closeHour: null, dayNums: [0] },
  ],

  directions: [
    {
      title: "By road / landmark",
      detail:
        "Head along World Oil Filling Station toward Lagos Garage; Olaiya Shopping Complex sits right behind Lagos Garage.",
    },
    {
      title: "Walk-in pickup",
      detail: "Ordered online? Show your order number at the pickup counter for instant seal & IMEI verification.",
    },
    {
      title: "Need help finding us?",
      detail: "Call or send a quick WhatsApp message on arrival and a team member will guide you in.",
    },
  ],
};
