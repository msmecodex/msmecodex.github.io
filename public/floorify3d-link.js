const token = new URLSearchParams(location.hash.slice(1)).get('d');
if (token && /^(?:gz\.)?[A-Za-z0-9_-]+$/.test(token)) {
  document.getElementById('open').href = 'floorify3d://view?d=' + token;
  document.getElementById('info').textContent = 'Explore the shared plan in the Floorify 3D Android app.';
} else if (location.hash) {
  document.getElementById('info').textContent = 'This link looks incomplete. Ask the sender for a new link.';
  document.getElementById('open').remove();
}
