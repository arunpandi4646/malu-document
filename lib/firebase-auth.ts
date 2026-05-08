import { GoogleAuthProvider, GithubAuthProvider, signInWithPopup } from "firebase/auth"
import { auth } from "./firebase"

const googleProvider = new GoogleAuthProvider()
const githubProvider = new GithubAuthProvider()

export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider)
}

export function signInWithGithub() {
  return signInWithPopup(auth, githubProvider)
}
