import {createRouter, createWebHistory} from 'vue-router'
import Login from '../views/Login.vue'
import Layout from '../components/Layout.vue'
import Main from '../views/Main.vue'
import User from '../views/User.vue'
import Profile from '../views/Profile.vue'
import Role from "../views/Role.vue";
import FileView from "../views/FileView.vue";
import RoomChat from '../views/RoomChat.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'login',
            component: Login,
        },
        {
            path: '/file-view',
            name: 'file-view',
            component: FileView
        },
        {
            path: '/',
            component: Layout,
            children: [
                {
                    path: 'main',
                    name: 'main',
                    component: Main,
                },
                {
                    path: 'rooms',
                    name: 'rooms',
                    component: Main,
                },
                {
                    path: 'rooms/:roomCode/chat',
                    name: 'room-chat',
                    component: RoomChat,
                },
                {
                    path: 'users',
                    name: 'users',
                    component: User,
                },
                {
                    path: 'profile',
                    name: 'profile',
                    component: Profile,
                },
                {
                    path: 'roles',
                    name: 'roles',
                    component: Role
                }
            ]
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/',
        },
    ],
})

// 简单路由守卫
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('ta_token')
    // 文件查看页面不需要token验证
    if (to.name === 'file-view') {
        next()
    } else if (to.name !== 'login' && !token) {
        next({name: 'login'})
    } else {
        next()
    }
})

export default router
