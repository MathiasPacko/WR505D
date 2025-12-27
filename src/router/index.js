import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/public/HomePage.vue')
    },
    {
      path: '/movies',
      name: 'movies',
      component: () => import('../views/public/MovieList.vue')
    },
    {
      path: '/movies/:id',
      name: 'movie-detail',
      component: () => import('../views/public/MovieDetail.vue')
    },
    {
      path: '/actors',
      name: 'actors',
      component: () => import('../views/public/ActorList.vue')
    },
    {
      path: '/actors/:id',
      name: 'actor-detail',
      component: () => import('../views/public/ActorDetail.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/public/LoginPage.vue')
    },
    {
      path: '/admin',
      component: () => import('../views/admin/AdminLayout.vue'),
      meta: { requiresAuth: true, requiresAdmin: true },
      children: [
        {
          path: '',
          name: 'admin',
          component: () => import('../views/admin/AdminDashboard.vue')
        },
        {
          path: 'movies',
          name: 'admin-movies',
          component: () => import('../views/admin/AdminMovies.vue')
        },
        {
          path: 'movies/new',
          name: 'admin-movies-create',
          component: () => import('../views/admin/AdminMovieForm.vue')
        },
        {
          path: 'movies/edit/:id',
          name: 'admin-movies-edit',
          component: () => import('../views/admin/AdminMovieForm.vue')
        },
        {
          path: 'actors',
          name: 'admin-actors',
          component: () => import('../views/admin/AdminActors.vue')
        },
        {
          path: 'actors/new',
          name: 'admin-actors-create',
          component: () => import('../views/admin/AdminActorForm.vue')
        },
        {
          path: 'actors/edit/:id',
          name: 'admin-actors-edit',
          component: () => import('../views/admin/AdminActorForm.vue')
        },
        {
          path: 'categories',
          name: 'admin-categories',
          component: () => import('../views/admin/AdminCategories.vue')
        },
        {
          path: 'users',
          name: 'admin-users',
          component: () => import('../views/admin/AdminUsers.vue')
        }
      ]
    }
  ]
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next('/')
  } else {
    next()
  }
})

export default router
