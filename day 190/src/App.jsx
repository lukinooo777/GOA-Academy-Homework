const toDoList = (
  <ol>
    <li>Learn React</li>
    <li>Become a Developer</li>
  </ol>
);

const container = document.getElementById('app');
const root = createRoot(container);
root.render(toDoList);

//ვქმნით ცვლადს სახელად toDoList სადაც შგვაქ სია 
//html დას ვპოულობთ ელემენტს რომელსაც აქვს id app და ვინახავთ container ცვლადსში
//რეაქტს ვეუბნებით რომ ამ containers  ში უნდა დაიწყოს reactit მუშაობა
//ბოლოს ვარენდერებთ უკვე todolist და გამოგვაქვს საიტზე