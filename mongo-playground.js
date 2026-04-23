const { MongoClient, ServerApiVersion } = require('mongodb');
const dotenv = require('dotenv');

dotenv.config();

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('Missing MONGO_URI in server/.env');
  process.exit(1);
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    console.log('Connected to MongoDB');

    const db = client.db('foodbridge');
    const foods = db.collection('foods');

    // List collections
    const collections = await db.listCollections().toArray();
    console.log('Collections in foodbridge:', collections.map((c) => c.name));

    // Insert sample document for playground testing
    const sampleFood = {
      name: 'Playground sandwich',
      quantity: '5 packs',
      expiry: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'available',
      createdAt: new Date(),
    };

    const insertResult = await foods.insertOne(sampleFood);
    console.log('Inserted sample food document:', insertResult.insertedId.toString());

    // Query the document back
    const insertedItem = await foods.findOne({ _id: insertResult.insertedId });
    console.log('Queried sample document:', insertedItem);

    // Clean up sample document if you want
    // await foods.deleteOne({ _id: insertResult.insertedId });
    // console.log('Removed playground document');
  } catch (error) {
    console.error('MongoDB playground error:', error);
  } finally {
    await client.close();
    console.log('MongoDB connection closed');
  }
}

run().catch((err) => console.error(err));
