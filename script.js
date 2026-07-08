function addCard(listId){

    let input = document.getElementById(listId + "Input");

    let text = input.value;

    if(text === ""){
        alert("Enter a task");
        return;
    }

    let card = document.createElement("div");
    card.className = "card";

    let task = document.createElement("p");
    task.innerText = text;

    card.appendChild(task);

    if(listId !== "todo"){
        let left = document.createElement("button");
        left.innerText = "←";

        left.onclick = function(){

            if(listId === "doing"){
                document.getElementById("todo").appendChild(card);
            }

            if(listId === "done"){
                document.getElementById("doing").appendChild(card);
            }

        };

        card.appendChild(left);
    }

    if(listId !== "done"){
        let right = document.createElement("button");
        right.innerText = "→";

        right.onclick = function(){

            if(listId === "todo"){
                document.getElementById("doing").appendChild(card);
            }

            if(listId === "doing"){
                document.getElementById("done").appendChild(card);
            }

        };

        card.appendChild(right);
    }

    let del = document.createElement("button");
    del.innerText = "Delete";

    del.onclick = function(){
        card.remove();
    };

    card.appendChild(del);

    document.getElementById(listId).appendChild(card);

    input.value = "";
}