class Chore {
    household;
    title;              
    doBy;            
    description;        // can be left blank
    instructions;       // can be left blank
    assignee; 
    isComplete;           // can be left blank          

    constructor(){
        this.household = null;
        this.title = "";
        this.doBy = null;
        this.description = "";
        this.instructions = "";
        this.assignee = "";
        this.isComplete = false;
    }

    constructor(household, title, doBy, description, instructions, assignee){
        this.household = household;
        this.title = title;
        this.doBy = doBy;
        this.description = description;
        this.instructions = instructions;
        this.assignee = assignee;
        this.isComplete = false;
    }

    constructor(household, title, doBy, assignee){
        this.household = household;
        this.title = title;
        this.doBy = doBy;
        this.assignee = assignee;
        this.description = "";
        this.instructions = "";
        this.isComplete = false;   
    }

    constructor(household, title, doBy){
        this.household = household;
        this.title = title;
        this.doBy = doBy;
        this.description = "";
        this.instructions = "";
        this.assignee = "";
        this.isComplete = false;
    }

    //setter and getter methods
    getTitle(){
        return this.title;
    }

    setTitle(title){
        this.title = title;
    }

    getDoBy(){
        return this.doBy;
    }

    setDoBy(doBy){
        this.doBy = doBy;
    }

    getDescription(){
        return this.description;
    }

    setDescription(description){
        this.description = description;
    }

    getInstructions(){
        return this.instructions;
    }

    setInstructions(instructions){
        this.instructions = instructions;
    }

    getAssignee(){
        return this.assignee;
    }

    setAssignee(assignee){
        this.assignee = assignee;
    }

    getIsComplete(){
        return this.isComplete;
    }

    setIsComplete(isComplete){
        this.isComplete = isComplete;
    }

    // actual methods
    displayChore(){
        //diplays the chore on the dashboard

    }

    toHTML(){
        // converts the chore to HTML format for display
        return `<div class="chore">
                    <style>
                        .chore {
                            border: 1px solid #000000;
                            background-color: #ffffff;
                            padding: 10px;
                            margin: 10px 0;
                        }
                    </style>

                    <h3>${this.title}</h3>
                    <p>Due by:${this.doBy}</p>
                    <br/>
                    <p>Description:${this.description}</p>
                    <br/>
                    <p>Instructions: ${this.instructions}</p>
                    <br/>
                    <p>Assignee: ${this.assignee}</p>
                </div>`;
    }

    deleteChore(){
        //deletes the chore from the dashboard
    }

    markComplete(){
        //marks the chore as complete (sends to bottom of the list and changes color or something to indicate completion)
    }
}

