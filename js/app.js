const initialTree = [
  {id:"product-updates",name:"Product Updates",type:"folder",count:18,children:[
    {id:"docs-3",name:"Docs 3.0",type:"file",locked:true},
    {id:"product-strategy",name:"Product Strategy",type:"file"}
  ]},
  {id:"sales-pipeline",name:"Sales Pipeline",type:"folder",count:16,children:[
    {id:"week-kickoff",name:"Week Kickoff",type:"folder",count:11,locked:true},
    {id:"untitled-folder",name:"Untitled Folder",type:"folder",count:2,open:true,children:[
      {id:"product-demo",name:"Product Demo",type:"file"},
      {id:"acme-training",name:"Acme AI Training",type:"spark",count:1}
    ]}
  ]},
  {id:"customer-support",name:"Customer Support Docs",type:"folder",count:9,children:[
    {id:"critical-issues",name:"Critical Issues",type:"folder",count:0,children:[
      {id:"incident-report",name:"Incident Report",type:"file"}
    ]},
    {id:"customer-feedback",name:"Customer Feedback",type:"file",count:2}
  ]}
];
const trees={basic:structuredClone(initialTree),premium:structuredClone(initialTree)};
const expanded={basic:new Set(["untitled-folder"]),premium:new Set(["product-updates","sales-pipeline","untitled-folder","customer-support"])};
const selected={basic:null,premium:null};
const toast=document.getElementById("toast");
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),1900);}
function findNode(list,id){for(const node of list){if(node.id===id)return node;if(node.children){const found=findNode(node.children,id);if(found)return found;}}return null;}
function iconFor(node){
  if(node.type==="folder")return '<span class="node-icon folder" aria-hidden="true">▱</span>';
  if(node.type==="spark")return '<span class="node-icon spark" aria-hidden="true">✣</span>';
  return '<span class="node-icon doc" aria-hidden="true">▯</span>';
}
function renderNodes(list,kind){
  return list.map(node=>{
    const hasChildren=!!(node.children&&node.children.length);
    const isOpen=expanded[kind].has(node.id);
    const isSelected=selected[kind]===node.id;
    return `<div class="tree-node" data-node="${node.id}">
      <div class="tree-row ${isSelected?"selected":""}" role="treeitem" aria-expanded="${hasChildren?isOpen:"false"}" aria-selected="${isSelected}" tabindex="0" data-kind="${kind}" data-id="${node.id}">
        <span class="chevron ${hasChildren?"":"empty"} ${isOpen?"open":""}" aria-hidden="true">›</span>
        ${iconFor(node)}
        <span class="node-name">${node.name}</span>
        ${node.locked?'<span class="node-lock" title="Restricted">▣</span>':""}
        ${node.count!==undefined?`<span class="node-count">${node.count}</span>`:""}
      </div>
      ${hasChildren?`<div class="tree-children" ${isOpen?"":"hidden"} role="group">${renderNodes(node.children,kind)}</div>`:""}
    </div>`;
  }).join("");
}
function render(kind){document.getElementById(`${kind}-tree`).innerHTML=renderNodes(trees[kind],kind);}
function activate(row){
  const kind=row.dataset.kind,id=row.dataset.id,node=findNode(trees[kind],id);
  if(!node)return;
  if(node.children&&node.children.length){
    expanded[kind].has(id)?expanded[kind].delete(id):expanded[kind].add(id);
  }else{
    selected[kind]=id;
    if(node.locked)notify(`${node.name} is restricted in this workspace.`);
    else notify(`${node.name} selected`);
  }
  render(kind);
}
document.querySelectorAll(".tree-list").forEach(list=>{
  list.addEventListener("click",event=>{
    const row=event.target.closest(".tree-row");if(row)activate(row);
  });
  list.addEventListener("keydown",event=>{
    if((event.key==="Enter"||event.key===" ")&&event.target.matches(".tree-row")){event.preventDefault();activate(event.target);}
  });
});
document.querySelectorAll("[data-add]").forEach(button=>{
  button.addEventListener("click",()=>{
    const kind=button.dataset.add;
    const name=prompt("Enter a name for the new item:");
    if(!name||!name.trim())return;
    const clean=name.trim().slice(0,45);
    trees[kind].push({id:`new-${Date.now()}`,name:clean,type:"folder",count:0});
    render(kind);notify(`${clean} added to ${kind} tree`);
  });
});
document.querySelector("[data-browse]").addEventListener("click",()=>{
  const kind="premium";
  function expandAll(nodes){nodes.forEach(node=>{if(node.children?.length){expanded[kind].add(node.id);expandAll(node.children);}});}
  expandAll(trees[kind]);render(kind);notify("All folders expanded");
});
document.querySelector(".workspace-switch").addEventListener("click",()=>notify("Workspace switcher preview"));
document.querySelector(".more-button").addEventListener("click",()=>notify("Workspace options preview"));
render("basic");render("premium");
