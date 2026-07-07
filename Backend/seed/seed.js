require('dotenv').config();

const mongoose = require('mongoose');
const Federation = require('../models/Federation');
const User = require('../models/User');
const Cluster = require('../models/Cluster');
const Group = require('../models/Group');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/gp_db';

const seedData = async () => {
  await mongoose.connect(uri);
  console.log(`Connected to ${mongoose.connection.name}`);

  await Promise.all([
    Federation.deleteMany({}),
    User.deleteMany({}),
    Cluster.deleteMany({}),
    Group.deleteMany({}),
  ]);

  const federations = await Federation.insertMany([
    {
      federationName: 'East Africa Federation',
      location: 'Nairobi',
      federationCode: '001',
    },
    {
      federationName: 'West Africa Federation',
      location: 'Lagos',
      federationCode: '002',
    },
    {
      federationName: 'Southern Federation',
      location: 'Cape Town',
      federationCode: '003',
    },
  ]);

  const [eastAfrica, westAfrica, southern] = federations;

  await User.insertMany([
    {
      federationId: eastAfrica._id,
      institutionType: 'Government',
      userRole: 'Field Officer',
      password: 'password123',
    },
    {
      federationId: eastAfrica._id,
      institutionType: 'NGO',
      userRole: 'Data Collector',
      password: 'password123',
    },
    {
      federationId: westAfrica._id,
      institutionType: 'Private',
      userRole: 'Supervisor',
      password: 'password123',
    },
    {
      federationId: southern._id,
      institutionType: 'Cooperative',
      userRole: 'Admin',
      password: 'password123',
    },
  ]);

  const clusters = await Cluster.insertMany([
    { federationId: eastAfrica._id, clusterName: 'Nairobi Central Cluster' },
    { federationId: eastAfrica._id, clusterName: 'Mombasa Coastal Cluster' },
    { federationId: eastAfrica._id, clusterName: 'Kisumu Lake Cluster' },
    { federationId: westAfrica._id, clusterName: 'Lagos Main Cluster' },
    { federationId: westAfrica._id, clusterName: 'Abuja Capital Cluster' },
    { federationId: southern._id, clusterName: 'Cape Town Metro Cluster' },
  ]);

  const [nairobi, mombasa, kisumu, lagos, abuja, capeTown] = clusters;

  await Group.insertMany([
    { clusterId: nairobi._id, groupName: 'Group Alpha' },
    { clusterId: nairobi._id, groupName: 'Group Beta' },
    { clusterId: nairobi._id, groupName: 'Group Gamma' },
    { clusterId: mombasa._id, groupName: 'Coastal Group A' },
    { clusterId: mombasa._id, groupName: 'Coastal Group B' },
    { clusterId: kisumu._id, groupName: 'Lake Group 1' },
    { clusterId: lagos._id, groupName: 'Lagos Group North' },
    { clusterId: lagos._id, groupName: 'Lagos Group South' },
    { clusterId: abuja._id, groupName: 'Capital Group A' },
    { clusterId: capeTown._id, groupName: 'Metro Group 1' },
    { clusterId: capeTown._id, groupName: 'Metro Group 2' },
  ]);

  console.log('Database seeded successfully.');
  console.log('');
  console.log('Sample login credentials:');
  console.log('  Federation: East Africa Federation');
  console.log('  Location: Nairobi');
  console.log('  Code: 001');
  console.log('  Institution Type: Government');
  console.log('  User Role: Field Officer');
  console.log('  Password: password123');

  await mongoose.disconnect();
};

seedData().catch((error) => {
  console.error('Seed failed:', error.message);
  process.exit(1);
});
