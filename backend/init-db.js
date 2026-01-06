// init-db.js - MongoDB Database Initialization Script
// Run this with: node init-db.js

require('dotenv').config();
const mongoose = require('mongoose');

async function initializeDatabase() {
    try {
        console.log('🚀 Starting Database Initialization...\n');
        console.log('='.repeat(60));

        // Connect to MongoDB
        console.log('\n📡 Connecting to MongoDB Atlas...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        console.log(`📊 Database: ${mongoose.connection.name}`);

        const db = mongoose.connection.db;

        // Create Users Collection
        console.log('\n👤 Creating Users Collection...');
        try {
            await db.createCollection('users', {
                validator: {
                    $jsonSchema: {
                        bsonType: 'object',
                        required: ['name', 'email', 'password', 'role'],
                        properties: {
                            name: {
                                bsonType: 'string',
                                minLength: 2,
                                description: 'Name must be a string with at least 2 characters'
                            },
                            email: {
                                bsonType: 'string',
                                pattern: '^\\S+@\\S+\\.\\S+$',
                                description: 'Email must be a valid email address'
                            },
                            password: {
                                bsonType: 'string',
                                minLength: 6,
                                description: 'Password must be at least 6 characters'
                            },
                            role: {
                                bsonType: 'string',
                                enum: ['user', 'admin'],
                                description: 'Role must be either user or admin'
                            },
                            createdAt: {
                                bsonType: 'date',
                                description: 'Creation timestamp'
                            },
                            updatedAt: {
                                bsonType: 'date',
                                description: 'Update timestamp'
                            }
                        }
                    }
                }
            });
            console.log('✅ Users collection created');
        } catch (error) {
            if (error.code === 48) {
                console.log('ℹ️  Users collection already exists');
            } else {
                throw error;
            }
        }

        // Create unique index on email
        console.log('📇 Creating unique index on email...');
        await db.collection('users').createIndex(
            { email: 1 },
            { unique: true, name: 'email_unique_index' }
        );
        console.log('✅ Email index created');

        // Create Items Collection
        console.log('\n📦 Creating Items Collection...');
        try {
            await db.createCollection('items', {
                validator: {
                    $jsonSchema: {
                        bsonType: 'object',
                        required: ['title', 'description', 'price', 'category', 'user'],
                        properties: {
                            title: {
                                bsonType: 'string',
                                maxLength: 100,
                                description: 'Title must be a string with max 100 characters'
                            },
                            description: {
                                bsonType: 'string',
                                maxLength: 500,
                                description: 'Description must be a string with max 500 characters'
                            },
                            price: {
                                bsonType: 'number',
                                minimum: 0,
                                description: 'Price must be a positive number'
                            },
                            category: {
                                bsonType: 'string',
                                enum: ['electronics', 'clothing', 'books', 'home', 'other'],
                                description: 'Category must be one of the predefined values'
                            },
                            inStock: {
                                bsonType: 'bool',
                                description: 'Stock availability flag'
                            },
                            user: {
                                bsonType: 'objectId',
                                description: 'Reference to user who created the item'
                            },
                            createdAt: {
                                bsonType: 'date',
                                description: 'Creation timestamp'
                            },
                            updatedAt: {
                                bsonType: 'date',
                                description: 'Update timestamp'
                            }
                        }
                    }
                }
            });
            console.log('✅ Items collection created');
        } catch (error) {
            if (error.code === 48) {
                console.log('ℹ️  Items collection already exists');
            } else {
                throw error;
            }
        }

        // Create text index for search
        console.log('📇 Creating text search index...');
        await db.collection('items').createIndex(
            { title: 'text', description: 'text' },
            { name: 'text_search_index' }
        );
        console.log('✅ Text search index created');

        // Create compound index for user queries
        console.log('📇 Creating user-date compound index...');
        await db.collection('items').createIndex(
            { user: 1, createdAt: -1 },
            { name: 'user_date_index' }
        );
        console.log('✅ User-date index created');

        // Display collection stats
        console.log('\n📊 Collection Statistics:');
        console.log('='.repeat(60));

        const userStats = await db.collection('users').stats();
        console.log('\n👤 Users Collection:');
        console.log(`   Documents: ${userStats.count}`);
        console.log(`   Indexes: ${userStats.nindexes}`);
        console.log(`   Size: ${(userStats.size / 1024).toFixed(2)} KB`);

        const itemStats = await db.collection('items').stats();
        console.log('\n📦 Items Collection:');
        console.log(`   Documents: ${itemStats.count}`);
        console.log(`   Indexes: ${itemStats.nindexes}`);
        console.log(`   Size: ${(itemStats.size / 1024).toFixed(2)} KB`);

        // List all indexes
        console.log('\n📇 Indexes:');
        console.log('='.repeat(60));

        console.log('\n👤 Users Indexes:');
        const userIndexes = await db.collection('users').indexes();
        userIndexes.forEach(index => {
            console.log(`   - ${index.name}: ${JSON.stringify(index.key)}`);
        });

        console.log('\n📦 Items Indexes:');
        const itemIndexes = await db.collection('items').indexes();
        itemIndexes.forEach(index => {
            console.log(`   - ${index.name}: ${JSON.stringify(index.key)}`);
        });

        console.log('\n' + '='.repeat(60));
        console.log('✅ Database initialization completed successfully!');
        console.log('='.repeat(60));

    } catch (error) {
        console.error('\n❌ Error initializing database:');
        console.error(error.message);
        console.error('\nFull error:', error);
    } finally {
        await mongoose.connection.close();
        console.log('\n🔌 Database connection closed');
    }
}

// Run initialization
initializeDatabase();
