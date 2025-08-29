<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <div class="w-full max-w-sm bg-white p-6 rounded-lg shadow-md">
      <h2 class="text-2xl font-bold mb-4 text-center">Sign Up</h2>
      
      <input v-model="email" type="email" placeholder="Email" class="w-full p-2 mb-3 border rounded" />
      <input v-model="password" type="password" placeholder="Password" class="w-full p-2 mb-3 border rounded" />
      
      <button @click="signUp" class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
        Sign Up
      </button>

      <p class="mt-3 text-sm text-center">
        Already have an account? <nuxt-link to="/login" class="text-blue-500">Login</nuxt-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { auth } from "~/plugins/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

const email = ref("");
const password = ref("");

const signUp = async () => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email.value, password.value);
    alert("Signup successful! ✅");
    console.log(userCredential.user);
  } catch (error) {
    alert(error.message);
  }
};
</script>
