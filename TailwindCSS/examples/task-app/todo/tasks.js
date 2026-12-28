const form = document.querySelector('form')
const list = document.querySelector('section')
const showCompleted = document.querySelector('input[type="checkbox"]')
const empty = document.querySelector('#empty')

const tasks = JSON.parse(localStorage.getItem('schoolTasks')) ?? [
  { task: 'Finish Technical Paper', subject: 'POS', due: '2026-12-31' },
  { task: 'Prepare English presentation', subject: 'English', due: '2027-01-08' }
]

function render() {
  list.replaceChildren()
  for (const task of tasks) {
    if (task.done && !showCompleted.checked) continue

    const card = document.createElement('div')
    card.className = 'rounded-2xl border border-gray-200 p-5'
    card.innerHTML = `
      <span class="rounded bg-blue-100 px-2 py-1 text-sm text-blue-800"></span>
      <h2 class="mt-3 text-xl font-semibold wrap-anywhere"></h2>
      <p class="text-sm text-slate-600"></p>
      <button class="mt-4 w-full rounded-full bg-blue-700 py-2 text-white
                     transition-colors hover:bg-blue-800 cursor-pointer">
        Mark as done
      </button>
    `

    card.querySelector('span').textContent = task.subject
    const title = card.querySelector('h2')
    title.textContent = task.task
    title.classList.toggle('line-through', !!task.done)
    const date = new Date(task.due + 'T00:00:00')
    card.querySelector('p').textContent = 'Due ' + date.toLocaleDateString('en-GB', { dateStyle: 'long' })

    const button = card.querySelector('button')
    if (task.done) button.textContent = 'Reopen task'
    button.onclick = () => {
      task.done = !task.done
      save()
    }
    list.append(card)
  }
  empty.hidden = list.childElementCount > 0
}

function save() {
  localStorage.setItem('schoolTasks', JSON.stringify(tasks))
  render()
}

form.onsubmit = event => {
  event.preventDefault()
  const task = Object.fromEntries(new FormData(form))
  tasks.unshift(task)
  form.reset()
  save()
}

showCompleted.onchange = render
render()
