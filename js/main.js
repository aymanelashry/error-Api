async function getApi(){
   var element =await fetch("https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886");
   var ayman = await element.json();
   var data = ayman.recipe;
   var myText="";
    for(var i=0 ; i<data.length; i++){
      var cartona = `
      
      <div class="col-md-4 ">
        <img src="${data[i].image_url}">
        <h2>${data[i].title}</h2>
        <h5>${data[i].id}</h5>
      `;
      myText=myText+cartona;
    }
document.querySelector(".test").innerHTML=myText;
};
getApi(); 