const inputName = document.getElementById('inputName');
const inputLastName = document.getElementById('inputLastName');
const inputNickname = document.getElementById('inputNickname');
const inputAge = document.getElementById('inputAge');
const btnSave = document.getElementById('btnSave');
const btnRemove = document.getElementById('btnRemove');

   
btnSave.addEventListener('click', () => {

    const name = inputName.value;
    const lastname = inputLastName.value;
    const nickname =inputNickname.value;
    const age = inputAge.value;

    const person = {

        name: name,
        lastname,
        nickname,
        age

    }

    console.log(person);
    const jsonString = JSON.stringify(person);
    console.log(jsonString);
    localStorage.setItem('person', jsonString)
    

});

btnRemove.addEventListener('click', () => {

    localStorage.removeItem('person');

});

document.addEventListener('DOMContentLoaded', () => {

    const dataLocal = localStorage.getItem('person');
    if(dataLocal){

        console.log('hay datos en local storage')
        console.log(dataLocal)
        const personx = JSON.parse(dataLocal)
        console.log('datos parseados')
        console.log(personx)

        inputName.value = personx.name;
        inputLastName.value = personx.lastname;
        inputNickname.value = personx.nickname;
        inputAge.value = personx.age;

    }

});

