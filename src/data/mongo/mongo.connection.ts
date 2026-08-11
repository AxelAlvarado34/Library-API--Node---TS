import mongoose from 'mongoose';

interface MongoOptions {
    mongoUrl: string,
    dbName: string
}

export class MongoConnection {

    static connect = async (options: MongoOptions) => {

        const { mongoUrl, dbName } = options;

        try {

            await mongoose.connect(mongoUrl, {
                dbName: dbName
            } as any);

            console.log('Connection success to Data Base');
            return true;

        } catch (error) {
            console.log('Mongo connection error');
            throw error;
        }

    }
}