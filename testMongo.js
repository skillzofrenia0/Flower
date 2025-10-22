
// npm install mongodb
const { MongoClient, ServerApiVersion } = require('mongodb');

// Cambia <PASSWORD> por tu contraseña real
const uri = "mongodb+srv://skillzofrenia0_db_user:Kawaiilove01997e19982033@cluster0.y1gaz0o.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Crear cliente
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Conectarse al servidor
    await client.connect();

    // Hacer ping para probar conexión
    await client.db("admin").command({ ping: 1 });
    console.log("✅ Conexión exitosa a MongoDB!");
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err);
  } finally {
    // Cerrar conexión
    await client.close();
  }
}

run();
