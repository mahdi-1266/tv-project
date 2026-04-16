import {channels} from './channels.js';
import {channelsList} from './channels.js';

// Selection of variables
let powerButton = document.getElementsByClassName('power-on')[0];
let dotLight = document.getElementsByClassName('dot')[0];
let TV = document.getElementsByClassName('tv')[0];
let channelName = document.getElementsByClassName('channel-name')[0];
let channelNum = document.getElementsByClassName('channel-num')[0];
let video = document.getElementsByClassName('video')[0];
let companyName = document.getElementsByClassName('companyName')[0];
let animatedText = document.getElementsByClassName('text-animation')[0];
let chaneelListPopup = document.getElementsByClassName('channel-box')[0];
let okButton = document.getElementsByClassName('ok')[0];
let channleBox = document.getElementsByClassName('channel-box')[0];
let displayTimeout;
let tvOn = false;


// روشن و خاموش تلویزیون
powerButton.addEventListener('click', switchToggle);
function switchToggle(){
   // tvOn = !tvOn => برای انجام دادن دو کار توسط یک بتن
   tvOn = !tvOn;
   if (tvOn) {
      dotLight.classList.add('green-dot');
      TV.classList.add('television');
      companyName.classList.add('show-company-name');

      // nasted setTimeOut() => To do the given tasks after a delayed time.
      displayTimeout = setTimeout(() => {
         animatedText.classList.add('animated-text');
         companyName.classList.remove('show-company-name');

         setTimeout(() => {
            video.classList.add('play-vidoe');
            video.play();
            channelName.classList.add('channel-number');
            animatedText.classList.remove('animated-text');
            TV.classList.remove('television');

            setTimeout(() => {
               channelName.classList.remove('channel-number');
            }, 3000); 
         }, 16000);
      }, 5000);
   }
   else{
      dotLight.classList.add('red-dot');
      TV.classList.remove('television');
      companyName.classList.remove('show-company-name');
      clearTimeout(displayTimeout);
      animatedText.classList.remove('animated-text');
      video.classList.remove('play-vidoe');
      video.pause();
   }
}

// The remote buttons to switch the channels
let remoteButtons = document.querySelectorAll('.remote-btn');
remoteButtons.forEach(
   button => button.addEventListener('click', function(){
      let selectedButton = parseInt(button.innerText);
      let channel = channels.find(ch => ch.channelNumber === selectedButton);
      if (channel) {
         showChannelInfo(channel.channelNumber);

         setTimeout(() => {
            showChannelInfo(channel.channelName);
            video.src = channel.video;
            video.play();
      }, 3000);
      } 
      else{
         alert("No channel found.");
      }
      
   })
);

// The channel name and number function
function showChannelInfo(name){
   let channelInfoBox = document.getElementById('channel-info');
   channelName.innerText = name;

   channelInfoBox.classList.remove('hidden');
   setTimeout(() => {
      channelInfoBox.classList.add('hidden');
   }, 3000);

}

// پنجره چینل ها 
okButton.addEventListener('click', displayChannelPopup);
let displayList = false;
function displayChannelPopup(){
   displayList = !displayList;
   if (displayList) {
      chaneelListPopup.classList.add('show-channel-popup');
      // وقتی تلویزیون خاموش است لست چینل ها نباید نشان داده شود.
      if (tvOn === false) {
         chaneelListPopup.classList.remove('show-channel-popup');
         alert("The television is turned off. Please turn it on.");
      }
   } else{
      chaneelListPopup.classList.remove('show-channel-popup');
   }
}

let channelList = document.getElementsByClassName('channel-detail');
for(let i = 0; i < channelList.length; i++){
	let button = channelList[i];
	button.addEventListener('click', changeChannel);

   let text = document.getElementsByClassName('text');
   for(let i = 0; i < text.length; i++){
      let button = text[i];
      button.innerHTML = channelsList[0].channel; 
   }
   let name = document.getElementsByClassName('channel-name');
   for(let i = 0; i < name.length; i++){
      let button = name[i];
      button.innerHTML = channelsList[0].text;
   }
}
function changeChannel(){
   alert("OK");
}