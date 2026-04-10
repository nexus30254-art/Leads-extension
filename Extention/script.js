let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBTN = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBTN = document.getElementById("delete-btn")
const tabBTN = document.getElementById("tab-btn")


let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
if(leadsFromLocalStorage){
  myLeads = leadsFromLocalStorage
  render(myLeads)
}

tabBTN.addEventListener("click", function(){
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
    myLeads.push(tabs[0].url)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
  })
})

function render(leads){
  let listItems = ""
  for(let i=0; i < leads.length; i++){
    listItems +=`<li> <a target='_blank' href='${leads[i]}'>${leads[i]}</a></li>`
  }
  ulEl.innerHTML = listItems
}


deleteBTN.addEventListener("dblclick", function(){
  localStorage.clear()
  myLeads = []
  render(myLeads)

})

inputBTN.addEventListener("click", function(){
  let value = inputEl.value
  if(value.trim()!== ""){
    myLeads.push(value)
    console.log(myLeads)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
  }
  render(myLeads)
})
