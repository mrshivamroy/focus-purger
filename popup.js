const purgeButton = document.getElementById('purgeBtn'); 
const restoreButton = document.getElementById('restoreBtn'); 

purgeButton.addEventListener('click', async () => { 
  // Step 1: Get all tabs in the current window 
    let tabs = await chrome.tabs.query({ currentWindow: true }); 
    let tabIdsToRemove = []; 
    let tabUrlsToSave = []; 
    
    for (let tab of tabs) { 
        if(!tab.active) tabIdsToRemove.push(tab.id); 
        if(!tab.active) tabUrlsToSave.push(tab.url); 
    } 
  // Step 2: Save URLs of background tabs and remove them 
    if(tabIdsToRemove.length > 0) await chrome.storage.local.set({ stashedTabs: tabUrlsToSave }); 
    if(tabIdsToRemove.length > 0) await chrome.tabs.remove(tabIdsToRemove);
}); 

restoreButton.addEventListener('click', async () => { 
  // Step 1: Retrieve stashed URLs and open them in new tabs 
    let storageData = await chrome.storage.local.get(['stashedTabs']); 
    let urls = storageData.stashedTabs || []; 
  
  // Step 2: Open each URL in a new background tab and clear storage 
    for (let link of urls) { 
        chrome.tabs.create({ url: link, active: false }); 
    } 
    
  // Finally, clear the stashed URLs from storage
    if(urls.length > 0) await chrome.storage.local.remove('stashedTabs'); 
});