const get_names = async (userId) => {
    try {

        const get_user = await axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
        return get_user.data

    } catch (error) {
        console.log(error)
    }
}

const get_product = async () => {

    try {
        const products = await axios.get("https://jsonplaceholder.typicode.com/todos")

        const output = document.querySelector("#output")
        products.data.forEach(async (singleData) => {

            const user_info = await get_names(singleData.userId)

            output.innerHTML += `
            
           <div class="bg-white text-black md:p-6 md:rounded-xl md:shadow-lg md:w-full md:max-w-md md:mb-6 mt-8">
                <h2 class="text-sm p-2 text-slate-800">User Id: ${singleData.userId}</h2>
                <h2 class="md:text-xl text-slate-800">Username: ${user_info.name}</h2>
                <h4 class="mt-2 md:text-lg">Task: ${singleData.title}</h4>
                <h2 class="mt-4 p-2 mb-10 inline-block rounded ${singleData.completed ? "bg-green-200" : "bg-red-200"}">
            Status: ${singleData.completed ? "Completed" : "Incomplete"}
        </h2>
    </div>
            
            `
        });

    } catch (error) {
        console.log(error)
    }

}


get_product()