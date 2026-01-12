//return user's inputted, stored date
async function fetchTargetDate() {
    try {
        //Promise resolves to an object w/targetDate key
        //destructure the object, undefined if there is no target date
        const {targetDate} = await chrome.storage.local.get("targetDate");
        return targetDate;
    }
    catch(error) {
        console.log("Failed to fetch tabs: ", error);
        return undefined;
    }
}

//returns the current display, either countdown or request box
async function fetchCurrentDisplay() {
    try {
        //Promise resolves to an object w/currentDisplay key
        //destructure the object, undefined if there is no current display
        const {currentDisplay} = await chrome.storage.session.get("currentDisplay");
        return currentDisplay;
    }
    catch(error) {
        console.log("Failed to fetch current display: ", error);
        //default to request display
        return "request";
    }
}

//returns the object representing the display's position
async function fetchDisplayPosition() {
    try {
        //Promise resolves to an object w/xCoord and yCoord keys
        const displayPositionObj = await chrome.storage.local.get("displayPosition");
        return displayPositionObj;
    }
    catch(error) {
        console.log("Failed to fetch current coordinates: ", error);
    }
}

//return user's current tab
async function fetchCurrentTab() {
    try {
        //Promise resolves to an array of tabs, usually 1
        const allTabs = await chrome.tabs.query({active: true, lastFocusedWindow: true});
        //Destructue it, undefined if no tabs
        const [currentTab] = allTabs;
        return currentTab;
    }
    catch(error) {
        console.log("Failed to fetch tabs: ", error);
        return undefined;
    }
}

//run when browser opens
chrome.runtime.onStartup.addListener(async () =>
    {
        const currentTab = await fetchCurrentTab();
        //there are no tabs
        if (currentTab == undefined) return;

        const targetDate = await fetchTargetDate();
        const displayPositionObj = await fetchDisplayPosition();
        chrome.tabs.sendMessage(currentTab.id, targetDate == undefined ? 
                                             //if date already inputted, tell tab's script to cue countdown at last position
                                             {action: "Display countdown", coords: displayPositionObj} :          
                                             //if date not inputted (undefined), tell tab's script to cue request at last position
                                             {action: "Display request", coords: displayPositionObj});
    }
);

//run when first installed or updated
chrome.runtime.onInstalled(async () => 
    {
        //initialize items
        chrome.storage.local.set({"targetDate" : undefined, "displayPosition" : {xCoord: 0, yCoord: 0}});
        chrome.storage.session.set({"currentDisplay" : "request"});

        const currentTab = await fetchCurrentTab();

        //tell tab's script to cue request display
        chrome.tabs.sendMessage(currentTab.id, {action: "Display request", xCoord: 0, yCoord: 0});
    }
);

//user has interacted with the display
chrome.runtime.onMessage.addListener((message) => 
    {
        try {
            switch (message.userAction) {
                                      //update current display to be request
                case "Changing date": chrome.storage.session.set({"currentDisplay" : "request"});
                                      break;
                                         //update target date and update display back to countdown
                case "Entered new date": chrome.storage.local.set({"targetDate" : message.date});
                                         chrome.storage.session.set({"currentDisplay" : "countdown"});
                                         break;
                               //no more display
                case "Exited": chrome.storage.session.set({"currentDisplay" : null});
                               break;
                        //update x and y coordinates
                default: chrome.storage.local.set({"xCoord" : message.x, "yCoord" : message.y});
            }
        }
        catch(error) {
            switch (message.userAction) {
                case "Changing date": console.log("Failed to update current display in storage");
                                      break;
                case "Entered new date": console.log("Failed to update date and current display in storage");
                                         break;
                case "Exited": console.log("Failed to update current display to closed");
                               break;
                default: console.log("Failed to update coordinates in storage");
            }
        }
    }
);

//run when new current tab
chrome.tabs.onActivated.addListener(async (activeInfo) => 
    {
        const currentDisplay = await fetchCurrentDisplay();
        //user has closed display
        if (!currentDisplay) return;

        const newTabId = activeInfo.tabId;
        const displayPositionObj = await fetchDisplayPosition();

        //tell tab's script to cue current display at current position
        chrome.tabs.sendMessage(newTabId, {action: "Display " + currentDisplay, coords: displayPositionObj});
    }
);


