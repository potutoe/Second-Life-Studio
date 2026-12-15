//this finds the account button and creates a dialog for signing up or logging in
const accountTrigger = document.getElementById('accountTrigger');
const accountDialog = document.createElement('dialog');

//this gives the dialog a name and adds the account form inside it
accountDialog.id = 'accountDialog';
accountDialog.className = 'account-dialog';
accountDialog.setAttribute('aria-labelledby', 'accountTitle');
accountDialog.innerHTML = `
  <div class="account-dialog-header">
    <h2 id="accountTitle">Create your account</h2>
    <button class="account-dialog-close" type="button" aria-label="Close dialog">&times;</button>
  </div>
  <div class="account-mode-switch" aria-label="Account options">
    <button type="button" data-account-mode="signup" aria-pressed="true">Sign up</button>
    <button type="button" data-account-mode="login" aria-pressed="false">Log in</button>
  </div>
  <form class="account-form">
    <label class="account-name-field">
      Name
      <input name="name" type="text" autocomplete="name" minlength="2" required>
    </label>
    <label>
      Email address
      <input name="email" type="email" autocomplete="email" required>
    </label>
    <label>
      Password
      <input name="password" type="password" autocomplete="new-password" minlength="8" required>
    </label>
    <button class="account-submit" type="submit">Create account</button>
  </form>
  <p class="account-note">Login to your account or sign-up to be a part of our community.</p>
  <p class="account-status" role="status" aria-live="polite"></p>
`;
document.body.appendChild(accountDialog);

//these variables keep the form parts ready for the functions below
const accountForm = accountDialog.querySelector('.account-form');
const accountTitle = accountDialog.querySelector('#accountTitle');
const accountStatus = accountDialog.querySelector('.account-status');
const accountNameField = accountDialog.querySelector('.account-name-field');
const accountNameInput = accountNameField.querySelector('input');
const accountPassword = accountForm.elements.password;
const accountSubmit = accountDialog.querySelector('.account-submit');
const accountModeButtons = accountDialog.querySelectorAll('[data-account-mode]');
let accountMode = 'signup';

//this switches the form between sign up and login
function setAccountMode(mode) {
  accountMode = mode;
  const isSignup = mode === 'signup';
  accountTitle.textContent = isSignup ? 'Create your account' : 'Log in';
  accountNameField.hidden = !isSignup;
  accountNameInput.required = isSignup;
  accountPassword.autocomplete = isSignup ? 'new-password' : 'current-password';
  accountSubmit.textContent = isSignup ? 'Create account' : 'Log in';
  accountStatus.textContent = '';
  accountModeButtons.forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.accountMode === mode);
  });
}

accountTrigger.setAttribute('aria-haspopup', 'dialog');
accountTrigger.setAttribute('aria-controls', accountDialog.id);
accountTrigger.setAttribute('aria-expanded', 'false');
let accountOpener = accountTrigger;

//this opens the dialog and prepares it for signing up
function openAccountDialog(event) {
  const opener = event.currentTarget;
  if (opener !== accountTrigger) event.preventDefault();
  const nav = document.querySelector('.nav');
  const navToggle = document.getElementById('navToggle');
  if (opener === accountTrigger && nav.classList.contains('open')) navToggle.click();
  opener.setAttribute('aria-haspopup', 'dialog');
  opener.setAttribute('aria-controls', accountDialog.id);
  opener.setAttribute('aria-expanded', 'true');
  accountOpener = opener;
  setAccountMode('signup');
  accountForm.reset();
  accountDialog.showModal();
  accountNameInput.focus();
}

accountTrigger.addEventListener('click', openAccountDialog);
//this lets the other join buttons open the same dialog
document.querySelectorAll('[data-open-account]').forEach(trigger => {
  trigger.addEventListener('click', openAccountDialog);
});

//this closes the dialog and returns focus to the button that opened it
accountDialog.querySelector('.account-dialog-close').addEventListener('click', () => {
  accountDialog.close();
});
accountDialog.addEventListener('close', () => {
  accountOpener.setAttribute('aria-expanded', 'false');
  accountOpener.focus();
  accountOpener = accountTrigger;
});
accountDialog.addEventListener('click', event => {
  if (event.target === accountDialog) accountDialog.close();
});
//this changes the form mode and clears the old values
accountModeButtons.forEach(button => {
  button.addEventListener('click', () => {
    setAccountMode(button.dataset.accountMode);
    accountForm.reset();
    if (accountMode === 'login') accountDialog.querySelector('[name="email"]').focus();
    else accountNameInput.focus();
  });
});

//this handles the form without sending it to a server
accountForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!accountForm.reportValidity()) return;

  accountStatus.textContent = accountMode === 'signup'
    ? 'Thanks for signing up!'
    : 'Thanks for trying to log in.';
  accountForm.reset();
});
