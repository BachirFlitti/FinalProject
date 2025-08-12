let workspaces=[];
function addWorkspace(){
    let name=document.getElementById("wname").value.trim();
    let type=document.getElementById("wtype").value.trim();
    if(name&&type){
        workspaces.push({name,type});
         document.getElementById("dataWork").innerHTML=
        workspaces.map(p=>`${p.name}-${p.type}`).join('<br>');
    }
}