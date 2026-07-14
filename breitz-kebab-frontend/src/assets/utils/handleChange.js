// Met à jour un state à partir d'un champ de formulaire
const handleChange = (event, setState) => {
  setState(event.target.value);
};

export default handleChange;
