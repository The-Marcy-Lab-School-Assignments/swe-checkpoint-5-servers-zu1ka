// TODO: Import the Pet model
const Pet = require('../models/petModel');


// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data from req.params or req.body
//   - Call the appropriate Pet model method
//   - Send the appropriate response with the correct status code

module.exports.createPet = (req, res) => {
  // Parse the name from req.body
  // If name is missing, send a 400 response with an error message
  // Otherwise, create the pet and send a 201 response
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Name is required.' });
  }
  const newPet = Pet.create(name);
  res.status(201).json(newPet);
};

module.exports.listPets = (req, res) => {
  // Get all pets and send them
  res.status(200).json(Pet.list());

};

module.exports.getPet = (req, res) => {
  // Parse the id from req.params (remember to convert to a Number!)
  // If the pet is not found, send a 404 response with an error message
  // Otherwise, send the pet
  const id = Number(req.params.id);
  const pet = Pet.find(id);
  if (!pet) {
    return res.status(404).json({ message: `Pet with id ${id} not found.` });
  }
  res.status(200).json(pet);
};

module.exports.updatePet = (req, res) => {
  // Parse the id from req.params and the name from req.body
  // If name is missing, send a 400 response
  // If the pet is not found, send a 404 response
  // Otherwise, send the updated pet
  const id = Number(req.params.id);
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: 'Name is required.' });
  }
  const pet = Pet.update(id, name);
  if (!pet) {
    return res.status(404).json({ message: `Pet with id ${id} not found.` });
  }
  res.status(200).json(pet);
};

module.exports.deletePet = (req, res) => {
  // Parse the id from req.params
  // If the pet is not found, send a 404 response
  // Otherwise, send the deleted pet
  const id = Number(req.params.id);
  const pet = Pet.destroy(id);
  if (!pet) {
    return res.status(404).json({ message: `Pet with id ${id} not found.` });
  }
  res.status(200).json(pet);
};
