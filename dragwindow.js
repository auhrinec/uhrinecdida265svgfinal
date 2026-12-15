//draggable div element
//from "intro to javascript" slides
dragElement(document.getElementById("windowpane"));

function dragElement(elmt)
{
    //only need y axis movement
    var pos2 = 0, pos4 = 0;
    var highest = 130, lowest = 470;

    if (document.getElementById(elmt.id + "header"))
        { //if present the header is wher eyou move the div from
            document.getElementById(elmt.id + "header").onmousedown = dragMouseDown;
        } else {
            //otherwise, move the div from anywhere inside the div
            elmt.onmousedown = dragMouseDown;
        }

    //only looking for y-axis movement
    function dragMouseDown(e)
    {
        e = e || window.event;
        e.preventDefault();
        //get mouse pos at start
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        //calls function when mouse moves
        document.onmousemove = elementDrag;
    }

   function elementDrag(e)
    {
        e = e || window.event;
        e.preventDefault();
        //calc new cursor pos
        pos2 = pos4 - e.clientY;
        pos4 = e.clientY;

        var topLim = elmt.offsetTop - pos2;
        //limiting movement
        if (topLim < highest)
        {
            topLim = highest;
        }
        if (topLim > lowest)
        {
            topLim = lowest;
        }

        elmt.style.top = topLim + "px";
    }

    function closeDragElement()
    { //stop moving when button is released
        document.onmouseup = null;
        document.onmousemove = null;
    }
}