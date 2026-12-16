/* Adventure Race HQ Firebase account sync. Uses Firebase's public web config. */
(function(){
  const firebaseConfig={
    apiKey:"AIzaSyB7RdDoD95ZKgzpl90khUPopWw8fixeBrI",
    authDomain:"adventure-race-hq.firebaseapp.com",
    projectId:"adventure-race-hq",
    storageBucket:"adventure-race-hq.firebasestorage.app",
    messagingSenderId:"45407872502",
    appId:"1:45407872502:web:409e229541d3b3b859d3d7"
  };
  const gate=document.getElementById('authGate'), form=document.getElementById('cloudLoginForm'), msg=document.getElementById('authMessage'), status=document.getElementById('cloudStatus');
  const say=(text)=>{if(msg)msg.textContent=text};
  const setStatus=(text)=>{if(status)status.textContent='Cloud: '+text};
  let auth,db,userRef,unsubscribe=null,saveTimer=null,applyingCloud=false,ready=false;
  try{
    if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
    auth=firebase.auth();db=firebase.firestore();
  }catch(e){setStatus('setup error');say('Firebase could not start. Please refresh and check your connection.');return;}
  form.addEventListener('submit',async e=>{
    e.preventDefault();const button=document.getElementById('cloudLoginButton');button.disabled=true;button.textContent='Signing in…';say('');
    try{await auth.signInWithEmailAndPassword(document.getElementById('cloudEmail').value.trim(),document.getElementById('cloudPassword').value);}
    catch(err){say(err.code==='auth/invalid-credential'?'Email or password is incorrect.':(err.message||'Unable to sign in.'));}
    finally{button.disabled=false;button.textContent='Sign in';}
  });
  window.arhqSignOut=()=>auth.signOut();
  window.arhqCloudSave=(payload)=>{
    if(!ready||!userRef||applyingCloud)return;
    clearTimeout(saveTimer);setStatus('saving…');
    saveTimer=setTimeout(()=>userRef.set({data:payload,updatedAt:firebase.firestore.FieldValue.serverTimestamp()}).then(()=>setStatus('synced')).catch(err=>{console.error(err);setStatus('sync error');}),450);
  };
  auth.onAuthStateChanged(async user=>{
    ready=false;window.arhqCloudReady=false;
    if(unsubscribe){unsubscribe();unsubscribe=null;}
    if(!user){gate.hidden=false;setStatus('signed out');say('Sign in with the email and password you created in Firebase.');return;}
    gate.hidden=true;setStatus('loading…');userRef=db.collection('users').doc(user.uid).collection('appState').doc('main');
    try{
      const snap=await userRef.get();
      if(snap.exists&&snap.data()&&snap.data().data){applyingCloud=true;window.ARHQApplyCloudData(snap.data().data);applyingCloud=false;}
      else{await userRef.set({data:window.ARHQGetLocalData(),updatedAt:firebase.firestore.FieldValue.serverTimestamp()});}
      ready=true;window.arhqCloudReady=true;setStatus('synced');
      unsubscribe=userRef.onSnapshot(snapshot=>{
        if(!snapshot.exists||!snapshot.data()||!snapshot.data().data||snapshot.metadata.hasPendingWrites)return;
        const remote=snapshot.data().data;const local=window.ARHQGetLocalData();
        if(JSON.stringify(remote)!==JSON.stringify(local)){applyingCloud=true;window.ARHQApplyCloudData(remote);applyingCloud=false;setStatus('synced');}
      },err=>{console.error(err);setStatus('sync error');});
    }catch(err){applyingCloud=false;console.error(err);setStatus('connection error');say('Could not load your cloud data. Check Firestore rules and internet connection, then refresh.');gate.hidden=false;}
  });
})();
