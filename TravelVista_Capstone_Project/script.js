function showToast(message){
  const toast=document.getElementById('toast');
  toast.textContent=message;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),2600);
}
function scrollToSection(id){document.getElementById(id).scrollIntoView({behavior:'smooth'});}
function searchTrip(){
  const place=document.getElementById('destinationSelect').value;
  const type=document.getElementById('travelType').value;
  const duration=document.getElementById('duration').value;
  showToast(`Searching ${duration} ${type.toLowerCase()} trips for ${place}...`);
  setTimeout(()=>scrollToSection('packages'),500);
}
function bookPackage(name){
  showToast(`${name} selected. Booking request started!`);
  scrollToSection('contact');
}
function submitContact(event){
  event.preventDefault();
  const name=document.getElementById('name').value.trim();
  showToast(`Thanks ${name}! Your enquiry has been submitted.`);
  event.target.reset();
}
