// ── Задание 1───────────────────────

interface User {
    id:   number
    name: string
}

interface Post {
    id:     number
    title:  string
    userId: number
}

interface PostComment {
    id:     number
    text:   string
    postId: number
}

const fetchUserData = (): Promise<User> => new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: 'Alexey' }), 1000)
})

const fetchUserPosts = (userId: number): Promise<Post[]> => new Promise((resolve) => {
    setTimeout(() => resolve([
        { id: 1, title: 'Post 1', userId },
        { id: 2, title: 'Post 2', userId }
    ]), 800)
})

const fetchPostComments = (postId: number): Promise<PostComment[]> => new Promise((resolve) => {
    setTimeout(() => resolve([
        { id: 1, text: 'Great post!', postId },
        { id: 2, text: 'Thanks!',    postId }
    ]), 600)
})

async function loadUserDataSequentially(): Promise<void> {
    console.log('=== Задание 1: Последовательная цепочка ===')

    const user     = await fetchUserData()
    console.log('Пользователь:', user)

    const posts    = await fetchUserPosts(user.id)
    console.log('Посты:', posts)

    const comments = await fetchPostComments(posts[0].id)
    console.log('Комментарии:', comments)
    console.log()
}


// ── Задание 2────────

const processString = (str: string): Promise<string> => new Promise((resolve) => {
    const delay = Math.floor(Math.random() * 500) + 200
    setTimeout(() => resolve(str.toUpperCase()), delay)
})

async function processStringsParallel(strings: string[]): Promise<void> {
    console.log('=== Задание 2: Параллельная обработка массива ===')
    console.log('Входные данные:', strings)

    const results = await Promise.all(strings.map((str: string) => processString(str)))
    console.log('Результат:', results)
    console.log()
}


// ── Задание 3───────────────

const promise1 = (): Promise<string> => new Promise((resolve) => {
    setTimeout(() => resolve('Промис 1 выполнен'), 500)
})

const promise2 = (): Promise<string> => new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Промис 2 упал с ошибкой!')), 300)
})

const promise3 = (): Promise<string> => new Promise((resolve) => {
    setTimeout(() => resolve('Промис 3 выполнен'), 700)
})

async function runParallelWithError(): Promise<void> {
    console.log('=== Задание 3: Обработка ошибки в Promise.all ===')

    try {
        const results = await Promise.all([promise1(), promise2(), promise3()])
        console.log('Результаты:', results)
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log('Поймана ошибка:', error.message)
        }
    }

    console.log('\nИспользуем Promise.allSettled:')
    const settled = await Promise.allSettled([promise1(), promise2(), promise3()])
    settled.forEach((result, index: number) => {
        if (result.status === 'fulfilled') {
            console.log(`Промис ${index + 1}: ${result.value}`)
        } else {
            console.log(`Промис ${index + 1}: ${(result.reason as Error).message}`)
        }
    })
    console.log()
}


// ── Задание 4──────────────────────────

const waitFor = (ms: number): Promise<string> => new Promise((resolve) => {
    setTimeout(() => resolve(`Ждали ${ms}мс`), ms)
})

async function processNumbers(numbers: number[]): Promise<void> {
    console.log('=== Задание 4: Динамическое время выполнения ===')
    console.log('Числа (миллисекунды):', numbers)

    const start   = Date.now()
    const results = await Promise.all(numbers.map((ms: number) => waitFor(ms)))
    const elapsed = Date.now() - start

    results.forEach((result: string) => console.log(result))
    console.log(`Всего ждали: ${elapsed}мс (максимум из ${Math.max(...numbers)}мс)`)
}


// ── Запуск ────────────────────────────────────────────────────────────

async function main(): Promise<void> {
    await loadUserDataSequentially()
    await processStringsParallel(['hello', 'world', 'node', 'javascript'])
    await runParallelWithError()
    await processNumbers([300, 100, 500, 200])
}

main()