const checkBoxList = document.querySelectorAll('.custom-checkbox')
const inputFields = document.querySelectorAll('.goal-input')
const errorLabel = document.querySelector('.error-label')
const progressValue = document.querySelector('.progress-value')

checkBoxList.forEach((checkBox )=> {
    checkBox.addEventListener('click', () => {

        const allGoalsAdded = [...inputFields].every((input) => {
            return input.value
        })
        if(allGoalsAdded) {
            checkBox.parentElement.classList.toggle('completed')
        }
        else {
            errorLabel.classList.add('show-error')
        }

        let tasksDone = 0
        checkBoxList.forEach((tickBox) => {
            if(tickBox.parentElement.classList.contains('completed'))
                tasksDone++
        })
        if(tasksDone == 0) {
            progressValue.style.width = '100%'
            progressValue.classList.remove('progress-started')
            progressValue.firstElementChild.textContent = "0";
        }
        else {
            progressValue.classList.add('progress-started')
            if(tasksDone == 1) {
                progressValue.style.width = '33%'
                progressValue.firstElementChild.textContent = "1";
            }
            else if(tasksDone == 2) {
                progressValue.style.width = '66%'
                progressValue.firstElementChild.textContent = "2";
            }
            else if(tasksDone == 3) {
                progressValue.style.width = '100%'
                progressValue.firstElementChild.textContent = "3";
            }
        }


    })   
})

inputFields.forEach((input) => {
    input.addEventListener('focus', () => {
        errorLabel.classList.remove('show-error')
    })
})
