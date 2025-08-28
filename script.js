const body=document.querySelector("body");
const textarea=document.querySelector("textarea");
const html = document.getElementById("html-code");
const css = document.getElementById("css-code");
const js = document.getElementById("js-code");
const output= document.getElementById("output");
const button=document.querySelector("button");

// function updateOutput() {
//     const html = htmlCode.value;
//     const css = `<style>${cssCode.value}</style>`;
//     const js = `<script>${jsCode.value}<\/script>`;


//    let fullCode = html + css + js;
//     outputAll.srcdoc = fullCode; 
// }


// htmlCode.addEventListener("input", updateOutput);
// cssCode.addEventListener("input", updateOutput);
// jsCode.addEventListener("input", updateOutput);

button.addEventListener("click",(e)=>{
    let htmlText=textarea.value
    output.innerHTML=htmlText;
    let cssStyle=css.value;
    output.innerHTML+=`<style>${cssStyle}</style>`
    let jsFun=js.value
    let script=document.createElement("script")
    script.textContent=jsFun
    output.append(script)
    console.log(script.textContent);
})



