document.querySelector('#convert-btn').addEventListener('click',
    ()=>{
        document.querySelector('#output').innerHTML="";
        const ctrl=document.querySelector('#converter').value;
        if(ctrl==="Numeral to Roman"){
            const inputValue=document.querySelector('#number').value;
            if(!isNumeric(inputValue)){
                document.querySelector('#output').innerHTML="Please enter a valid number";
            }
            else if(inputValue<0){
                document.querySelector('#output').innerHTML="Please enter a number greater than or equal to 1";
            }
            else if(inputValue>=4000){
                document.querySelector('#output').innerHTML="Please enter a number less than or equal to 3999";
            }
            else {
                document.querySelector('#output').innerHTML=NumberToRoman(inputValue);
            }
        }
        else {
            const inputValue=document.querySelector('#number').value;
            if(!isAlphabet(inputValue)){
                document.querySelector('#output').innerHTML="Please enter a valid number";
            }
            else {
                document.querySelector('#output').innerHTML=RomanToNumber(inputValue);
            }
        }
    }
);
document.querySelector('#converter').addEventListener('change',
    ()=>{
        document.body.classList.toggle("dark-mode");
    }
)
function isAlphabet(str) {
  if (str.length === 0) return false; 
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    if (
      !(code >= 65 && code <= 90) && 
      !(code >= 97 && code <= 122)   
    ) {
      return false;
    }
  }
  return true;
}
function isNumeric(val) {
  return !isNaN(val) && !isNaN(parseFloat(val));
}

function RomanToNumber(str){
    let ans=0;
    let i=0;
    let n=str.length;
    while(i<n){
        if(str[i]==='M' || str[i]=='m'){
            ans+=1000;
            i++;
        }
        if(str[i]==='D' || str[i]=='d'){
            ans+=500;
            i++;
        }
        if(str[i]==='C' || str[i]=='c'){
            if(i<n && (str[i+1]=='M' || str[i+1]==='m')){
                ans+=900;
                i+=2;
            }
            else if(i<n && (str[i+1]==='D' || str[i+1]==='d')){
                ans+=400;
                i+=2;
            }
            else{
                while(i<n && (str[i]==='C' || str[i]==='c')){
                    ans+=100;
                    i++;
                }
            }
        }
        if(str[i]==='L' || str[i]==='l'){
            ans+=50;
            i++;
        }
        if(str[i]==='X' || str[i]==='x'){
            if(i<n && (str[i+1]=='C' || str[i+1]==='c')){
                ans+=90;
                i+=2;
            }
            else if(i<n && (str[i+1]==='L' || str[i+1]==='l')){
                ans+=40;
                i+=2;
            }
            else{
                while(i<n && (str[i]==='X' || str[i]==='x')){
                    ans+=10;
                    i++;
                }
            }
        }
        if(str[i]==='V' || str[i]==='v'){
            ans+=5;
            i++;
        }
        if(str[i]==='I' || str[i]==='i'){
            if(i<n && (str[i+1]=='X' || str[i+1]==='x')){
                ans+=9;
                i+=2;
            }
            else if(i<n && (str[i+1]==='V' || str[i+1]==='v')){
                ans+=4;
                i+=2;
            }
            else{
                while(i<n && (str[i]==='I' || str[i]==='i')){
                    ans+=1;
                    i++;
                }
            }
        }
        if((str[i]!='M' || str[i]!='m') && (str[i]!='C' || str[i]!='c') && (str[i]!='X' || str[i]!='x') && (str[i]!='L' || str[i]!='l') && (str[i]!='D' || str[i]!='d') && (str[i]!='I' || str[i]!='i')){
            break;
        }
    }
    return ans;
}

function NumberToRoman(n){
    let str=""
    while(n>=1000){
        str+='M' ;
        n=n-1000;
    }
    if(n>=900){
        str+='CM';
        n=n-900;
    }
    else if(n>=500){
        str+='D';
        n=n-500;
    }
    else if(n>=400){
        str+='CD';
        n=n-400;
    }
    while(n>=100){
        str+='C';
        n=n-100;
    }
    if(n>=90){
        str+='XC';
        n=n-90;
    }
    else if(n>=50){
        str+='L';
        n=n-50;
    }
    else if(n>=40){
        str+='XL';
        n=n-40;
    }
    while(n>=10){
        str+='X';
        n=n-10;
    }
    if(n==9){
        str+='IX';
        n=n-9;
    }
    else if(n>=5){
        str+='V';
        n=n-5;
    }
    else if(n==4){
        str+='IV';
        n=n-4;
    }
    while(n>0){
        str+='I';
        n--;
    }
    
    return str;
}