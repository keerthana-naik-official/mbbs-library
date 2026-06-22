import { useState } from "react";
import { books } from "./data/books";

import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronRight as Arrow,
  Search,
  StickyNote
} from "lucide-react";



function App(){


const [bookIndex,setBookIndex]=useState(0);

const [open,setOpen]=useState({});

const [search,setSearch]=useState("");

const [view,setView]=useState("all");



// completed storage

const [completed,setCompleted]=useState(

JSON.parse(
localStorage.getItem("completed")
)
||
{}

);



// notes storage

const [notes,setNotes]=useState(

JSON.parse(
localStorage.getItem("notes")
)
||
{}

);



const book=books[bookIndex];






// ===================
// BOOK SWITCH
// ===================


function nextBook(){

setBookIndex(
(bookIndex+1)%books.length
);

setOpen({});

}


function prevBook(){

setBookIndex(
(bookIndex-1+books.length)%books.length
);

setOpen({});

}






// ===================
// COMPLETE
// ===================


function toggleTopic(topic){


const key =
book.id+"-"+topic;


const updated={

...completed,

[key]:!completed[key]

};


setCompleted(updated);


localStorage.setItem(

"completed",

JSON.stringify(updated)

);

}







// ===================
// NOTES
// ===================



function saveNote(topic,value){


const key=
book.id+"-"+topic;


const updated={

...notes,

[key]:value

};


setNotes(updated);


localStorage.setItem(

"notes",

JSON.stringify(updated)

);


}









// ===================
// COUNTS
// ===================


const allTopics =

book.sections.flatMap(

s=>s.topics

);



const doneCount =

allTopics.filter(

t=>completed[book.id+"-"+t]

).length;









return(

<div className="app">



<h1>

<BookOpen/>

MBBS Library

</h1>







{/* BOOK SELECT */}

<div className="bookSelect">


<button onClick={prevBook}>

<ChevronLeft/>

</button>



<div>

<h2>

{book.icon} {book.name}

</h2>


<p>

{book.author}

</p>


</div>



<button onClick={nextBook}>

<ChevronRight/>

</button>


</div>








{/* PROGRESS */}


<h3>

Progress {doneCount}/{allTopics.length}

</h3>



<progress

value={doneCount}

max={allTopics.length}

/>









{/* VIEW BUTTONS */}


<div className="filters">


<button onClick={()=>setView("all")}>

📚 All Topics

</button>



<button onClick={()=>setView("done")}>

✅ Completed

</button>


</div>










{/* SEARCH */}


<div className="searchBox">


<Search size={20}/>


<input

placeholder="Search topic..."

value={search}

onChange={
e=>setSearch(e.target.value)
}

/>


</div>









{/* COMPLETED VIEW */}


{

view==="done"

&&


<div>


<h2>

Completed Topics

</h2>



{


allTopics

.filter(

t=>completed[book.id+"-"+t]

)

.map(t=>(



<div

className="card finished"

key={t}

>


✅


<b>

{t}

</b>


</div>



))


}


</div>


}











{/* ALL TOPICS */}


{

view==="all"

&&


book.sections.map(section=>{



const filtered =

section.topics.filter(

t=>

t.toLowerCase()

.includes(

search.toLowerCase()

)

);




if(filtered.length===0)

return null;






return(



<div

className="section"

key={section.name}

>





<div

className="sectionTitle"

onClick={()=>


setOpen({

...open,

[section.name]:

!open[section.name]

})


}

>



{

open[section.name]

?

<ChevronDown/>

:

<Arrow/>

}




<h2>

{section.name}

</h2>




</div>







{

open[section.name]

&&



filtered.map(topic=>{



const key=

book.id+"-"+topic;





return(



<div

className={

completed[key]

?

"card finished"

:

"card"

}

key={topic}

>





<input

type="checkbox"


checked={

completed[key]

||

false

}


onChange={()=>toggleTopic(topic)}

/>




<div className="topicBody">



<b>

{topic}

</b>





<div className="noteBox">


<StickyNote size={16}/>



<input

placeholder="Add note..."


value={

notes[key]

||

""

}


onChange={

e=>

saveNote(

topic,

e.target.value

)

}

/>


</div>






</div>





</div>


)



})



}




</div>



)


})


}







</div>

)


}



export default App;