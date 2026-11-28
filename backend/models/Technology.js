const mongooes = require("mongoose");

const TechnologySchema = new mongooes.Schema({
    name: "String",
    slug: "String",
});

module.exports = mongooes.model("Technology", TechnologySchema);