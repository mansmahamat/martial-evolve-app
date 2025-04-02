// @ts-nocheck
import { 
  authenticateUser, 
  createSupabaseAdmin, 
  respondWithError, 
  respondWithSuccess 
} from '../_utils/auth.ts'

Deno.serve(async (req: Request) => {
  try {
    const { user } = await authenticateUser(req)
    
    const supabaseAdmin = createSupabaseAdmin()
    
    const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(user.id)

    if (deleteError) {
      return respondWithError('Failed to delete user', 500)
    }

    return respondWithSuccess({ message: 'User deleted successfully' })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'An unknown error occurred'
    const status = message.includes('Failed to authenticate') || message.includes('User not found') ? 401 : 500
    return respondWithError(message, status)
  }
})