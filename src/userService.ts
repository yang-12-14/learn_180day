import {users} from './data'
import {User} from './types'
function addUser(user:User):void{
  users.push(user)
}
function getUserById(id:number):User|undefined{
  return users.find((user)=>user.id===id)
}
function updateUsername(id: number, newUsername: string): boolean{
  const user = getUserById(id)
  if (user) {
    user.username = newUsername
    return true
  }
  return false
}
function deleteUser(id: number): boolean{
  const user = getUserById(id)
  if (user) {
    users.splice(users.indexOf(user), 1)
    return true
  }
  return false
}
export {addUser,getUserById,updateUsername,deleteUser}