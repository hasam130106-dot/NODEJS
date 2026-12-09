
const { client, dbName } = require('./dbConnection');

const getCollection = () => {
    return client.db(dbName).collection('tasks');
};

class Task {
    static getAll(filter = {}) {
        return getCollection().find(filter).toArray();
    }

    static getById(id) {
        return getCollection().findOne({ _id: id });
    }

    static create(data) {
        return getCollection().insertOne(data);
    }

    static update(id, data) {
        return getCollection().updateOne(
            { _id: id },
            { $set: data }
        );
    }

    static delete(id) {
        return getCollection().deleteOne({ _id: id });
    }
}

module.exports = Task;
