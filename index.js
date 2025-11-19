const express = require('express');
const app = express();

app.get('apiproductosdisponibles', (req, res) = {
  res.json([
    { id 1, nombre Papa blanca, stock 120 },
    { id 2, nombre Maíz Chala, stock 80 },
    { id 3, nombre Café orgánico, stock 50 }
  ]);
});

app.listen(3000, () = {
  console.log(API SiembraConnect corriendo en puerto 3000);
});
