// Reveal milestones on scroll
const milestones = document.querySelectorAll('.milestone');
function showMilestones() {
  const triggerBottom = window.innerHeight * 0.9;
  milestones.forEach(milestone => {
    const top = milestone.getBoundingClientRect().top;
    if (top < triggerBottom) {
      milestone.classList.add('show');
    }
  });
}
window.addEventListener('scroll', showMilestones);
showMilestones();