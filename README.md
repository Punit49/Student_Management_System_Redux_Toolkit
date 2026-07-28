## **1.** Introduction to Redux Toolkit **-**

Redux Toolkit is an official package created by the Redux team to simplify Redux implementation without changing its internal principles. Internally, it still uses the Redux engine, but it comes with a modern and simpler syntax than classic Redux. It reduces the complexity and repetitive code developers face while working with older Redux syntax and file structures. RTK includes built-in methods for creating stores, slices, and reducers, etc. to solve this problem. 

## **2. Why Redux Toolkit was introduced -**

Before Redux was introduced, data was shared by passing it through nested components. Let’s take an example: imagine we are building an “add to cart” feature. Now, the navbar has a cart menu link that leads to the cart page, and it also has a counter that displays how many items are in the cart.

Let’s take an look on this structure  - 

<img src="./Student_Management_System/src/assets/props.png" alt="The props drilling ki problem" width="900"/>

Now, the “add to cart” button is inside the product details component, which is deeply nested. One big question is: where should the state live so that it is accessible to both the navbar and the product details page?

To solve this, we define the state in the App component (state lifting up), and we pass that state to the navbar, then to Home → Product List → Product Item → and finally to the Product Details component.

One big problem here is prop drilling. Even though Home, Product List, and Product Item don’t need that state, they still have to accept it and pass it to their children. This unnecessary passing of data becomes a big bottleneck in larger applications.

So, we need a store where data is centralized—and that’s where Redux Toolkit was introduced. It provides a central data store where all the state and data is stored. When any component needs any data/state, it can simply ask Redux for it. Components still can’t directly access that state; instead, they request it from Redux by creating a dispatch.

<img src="./Student_Management_System/src/assets/redux.png" alt="The solution - redux" width="900"/>


## 3. Core concepts and functions of redux toolkit -

# **1. Store**

The **Store** is the place where Redux Toolkit keeps all the shared data of the application. Instead of keeping the same data in different components, Redux stores it in one central place called the **Store**. Whenever any component needs that data, it can get it directly from the store instead of asking its parent component.

For example, in a shopping website, the cart items, logged-in user, wishlist, and theme can all be stored inside the Redux Store.

# **2. State**

**State** simply means the data that the application is using right now.

For example, the products in the cart, the current user, or whether the theme is dark or light are all part of the application's state.

# **3. Slice**

A **Slice** is a small section of the Redux Store that manages a single feature of the application.

Instead of putting all the application's state into one large file, Redux Toolkit allows us to divide it into smaller and more manageable pieces called slices. Each slice is responsible for only one feature, such as the cart, user, products, or theme.

# **4. Initial State**

Initial state means starting point for the state, basically the first value an state gets, every slice needs some default data when the application starts & this default data is **Initial State**. It defines how the state should look before the user performs any action.

For example, when a shopping application first opens, the cart is empty and the total number of items is zero, these values become initial state. 

# **5. Reducer**

A Reducer is a function whose job is to update the state.. whenever something needs to change, such as adding an item to the cart or removing a product, redux sends request to a reducer. The reducer contains the logic that decides how the state should be updated.

In simple words, reducers are responsible for handling all state changes inside Redux.

# **6. Action**

An **Action** is simply a message that tells Redux what should happen.

It doesn't update the state by itself. Instead, it only describes the operation that needs to be performed.

For example, when a user clicks the **Add to Cart** button, an action is created saying that a product should be added to the cart. Redux then forwards this action to the appropriate reducer.

# **7. Dispatch**

Creating an action is not enough because Redux doesn't know about it automatically.

To send an action to Redux, we use **dispatch(),** Dispatch acts like a messenger between the React application and the Redux Store. It delivers the action to Redux, allowing the correct reducer to execute and update the state.

Without dispatch, Redux would never know that something happened.

# 8. Payload

A **Payload** is the actual data that is sent along with an action. While the action tells Redux what needs to happen, the payload provides the information needed to complete that task. For example, when adding a product to the cart, the payload contains the product details that should be added.

# **9.** configureStore()

configureStore() is used to create the Redux Store.

It connects all the slices together and prepares the store for the application.

# **10. createSlice()**

createSlice() is used to create a slice., Inside it we define the slice name, the initial state, and the reducers, Redux Toolkit then automatically creates the required actions and action creators for us. This saves a lot of time and reduces unnecessary code.

# 11. useSelector()

useSelector() is a React Hook used to read data from the Redux Store. Instead of receiving data through props, a component can directly access the state it needs from the store. Whenever that data changes, the component automatically updates and displays the latest value.

# 12. useDispatch()

useDispatch() is a React Hook used to send actions to the Redux Store. It gives a component access to the dispatch() function, which is used whenever we want to update the state. Every state change in Redux starts by dispatching an action.

## 4. Complete Redux Toolkit Flow

Now let's understand how all these concepts work together.

When the application starts, configureStore() creates the Redux Store. The store contains different slices, and every slice starts with its own initial state.

Whenever a user performs an action, such as clicking the Add to Cart button, the component first creates an action and dispatches it using dispatch(). If the action needs additional information, such as the product details, that information is sent as the payload.

Redux receives the dispatched action and forwards it to the appropriate reducer inside the slice. The reducer updates the state stored in the Redux Store.

Finally, every component that is using useSelector() automatically receives the updated state and re-renders with the latest data.

This centralized approach removes the need for prop drilling because components no longer depend on their parent components for shared data. Instead, they simply read the required state directly from the Redux Store whenever they need it.

<img src="./Student_Management_System/src/assets/reduxArc.png" alt="The props drilling ki problem" width="900"/>

```
User clicks "Add to Cart"
          │
          ▼
dispatch(addToCart(product))
          │
          ▼
Action is sent
          │
          ▼
Reducer runs
          │
          ▼
Redux Store updates
          │
          ▼
Navbar reads updated cart count using useSelector()
          │
          ▼
Product page also gets updated automatically
```

## **5. Folder Structure of Redux Toolkit -**

To keep a Redux Toolkit project clean and organized, we can create a separate **redux** folder. This folder contains all the files related to Redux, like store and slices etc, 

```
src/
│
├── redux/
│   ├── store.js
│   └── slices/
│       ├── cartSlice.js
│       ├── userSlice.js
│       └── productSlice.js
│
├── components/
├── pages/
├── App.jsx
└── main.jsx
```

---

#### 1. redux/ -

The redux folder contains everything related to Redux Toolkit. It helps keep all Redux files in one place, making the project easier to maintain.

#### 2. store.js -

The store.js file is where we create the Redux Store using configureStore(). This file combines all the slices into a single store. 

---

#### **3. slices -** The slices folder contains all the Redux slices of the application. Each feature has its own slice file. like -

- cartSlice.js manages cart-related data.
- productSlice.js manages product-related data.

#### **4. cartSlice.js -** This file contains everything related to our shopping cart.

Inside it, we define: The slice name, Initial state, Reducers

#### **5. productSlice.js -** This slice manages product-related data.

like  - Product list, Product details etc

## 6. Real-World Use Cases of RTK -

### **1. Shopping Cart**

In an online shopping website, the cart is used in many places like the **Navbar**, **Product Page**, and **Cart Page,** RTK stores the cart data in one place, so every component can use the same cart data.

### **2. User Login**

After a user logs in, their information is needed on many pages like the **Navbar**, **Profile**, and **Dashboard**., RTK  stores the user information, so every page can use it.

### **3. Dark Mode / Light Mode**

Many websites have a dark mode and a light mode, RTK  stores the selected theme, so the whole application changes at the same time.

### **4. Wishlist**

Users can save products in a wishlist, The wishlist is shown on different pages, so Redux Toolkit stores it in one place.

## **7. Additional Things I Explored -**

## **1. Using Local Storage with Redux Toolkit**

While learning Redux Toolkit, I also explored using **Local Storage** with it. I built a simple **Student Management CRUD** app where users can add, edit, and delete students. At first, all the student data was lost after refreshing the page because Redux stores data only while the application is running.

To solve this, I saved the Redux state in **Local Storage**. When the application starts again, the data is loaded from Local Storage back into the Redux Store. Because of this, the student data stays even after refreshing the page.

## **2. Why Not Context API? Why Redux Toolkit?**

Secondly I also learned the difference between **Context API** and **Redux Toolkit**. Context API is a good choice for small applications where only a little data needs to be shared.

For bigger applications, Redux Toolkit is a better choice because it stores all the shared data in one central **Store**. Any component can access or update the data directly, making the application easier to manage and avoiding prop drilling.

## 8. Challenge I faced -

The one main challenge i faced while learning to Redux Toolkit is, its complex flow like how the state is updating from where reducers are called, there was a so much confusion at first, but to overcome this, i decided to practice it 3-4 times, so it gets stuck in mind and i also understood its architecture multiple times and also by creating its diagram to visually understand it, and after all this efforts i was able to develop my Student Management Project Myself.    

## 9. One interesting thing I learned and explored

one interesting thing i learned during this hackathon was about Imme in Redux Toolkit, At first. I was thinking we are directly changing the state, and I was confused because Redux says state should not be mutated, later i understood that redux toolkit uses Immer behind the scenes, so it creates a new state automatically. I found this really interesting because it makes coding much easier

## 10. Things I have learned during this hackathon challenege -

1. What the Redux toolkit Is
2. How Redux is different from redux toolkit
3. If redux was already there then why we need to introduce redux toolkit
4. Why it is preffered to use redux toolkit instead oi context api in bigger larger apps.
5. How we can implement it in our react application and both works synchronously together
6. The problems that redux toolkit solves
7. How it works behind the scenes - its internal working and architecture
8. its important concepts and functions like configureStore, createSlice, useDispatch, useSelector etc
9. the concept of immer inside redux toolkit was interesting
10. and many more small things were there to learn while building my project  

### Punit Sahu ——