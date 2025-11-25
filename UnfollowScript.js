function find_buttons(){
    const buttons = Array.from(document.querySelectorAll('input.btn.btn-sm'));
    return buttons.filter(button => button && button.value === 'Unfollow' && !button.disabled && button.parentElement.getAttribute("hidden") != "hidden");
}

let buttons = find_buttons();
let index = 0;
const timeToExecution = 800; //ms
const timeToWaitAfterPaginateClick = 3500; //3.5s

async function processButtons() {
    if (index >= buttons.length || buttons.length === 0) {
        const paginate = Array.from(document.querySelectorAll("#user-profile-frame > div > div.paginate-container > div a")).filter(el => el.innerHTML == "Next")[0];
        if (paginate) {
            paginate.click();
            await new Promise(r => setTimeout(r, timeToWaitAfterPaginateClick));
            buttons = find_buttons();
            index = 0;
        } else 
            return;
    }

    const button = buttons[index];
    if (button) button.click();
    index++;

    setTimeout(processButtons, timeToExecution);
}

await processButtons();