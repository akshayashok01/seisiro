import { describe, it, expect } from 'vitest'
import { User } from '../User'
import { Email } from '../../value-objects/Email'
import { UserId } from '../../value-objects/UserId'

describe('User Entity', () => {
  describe('creation', () => {
    it('should create a user with valid data', () => {
      const id = UserId.create('user-123')
      const email = Email.create('test@example.com')
      const name = 'John Doe'
      
      const user = User.create(id, email, name)
      
      expect(user.id).toBe(id)
      expect(user.email).toBe(email)
      expect(user.name).toBe(name)
      expect(user.isActive).toBe(true)
      expect(user.createdAt).toBeInstanceOf(Date)
      expect(user.updatedAt).toBeInstanceOf(Date)
    })
    
    it('should create an inactive user when specified', () => {
      const id = UserId.create('user-123')
      const email = Email.create('test@example.com')
      const name = 'John Doe'
      
      const user = User.create(id, email, name, false)
      
      expect(user.isActive).toBe(false)
    })
    
    it('should throw error for empty name', () => {
      const id = UserId.create('user-123')
      const email = Email.create('test@example.com')
      
      expect(() => User.create(id, email, '')).toThrow('User name cannot be empty')
    })
    
    it('should throw error for name that is too long', () => {
      const id = UserId.create('user-123')
      const email = Email.create('test@example.com')
      const longName = 'a'.repeat(101)
      
      expect(() => User.create(id, email, longName)).toThrow('User name is too long')
    })
  })
  
  describe('email update', () => {
    it('should update email and touch updatedAt', () => {
      const user = User.create(
        UserId.create('user-123'),
        Email.create('old@example.com'),
        'John Doe',
      )
      
      const originalUpdatedAt = user.updatedAt
      
      // Wait a bit to ensure timestamp difference
      setTimeout(() => {
        const newEmail = Email.create('new@example.com')
        user.updateEmail(newEmail)
        
        expect(user.email).toBe(newEmail)
        expect(user.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime())
      }, 1)
    })
    
    it('should not update if email is the same', () => {
      const email = Email.create('test@example.com')
      const user = User.create(
        UserId.create('user-123'),
        email,
        'John Doe',
      )
      
      const originalUpdatedAt = user.updatedAt
      
      user.updateEmail(email)
      
      expect(user.updatedAt).toBe(originalUpdatedAt)
    })
  })
  
  describe('name update', () => {
    it('should update name and touch updatedAt', () => {
      const user = User.create(
        UserId.create('user-123'),
        Email.create('test@example.com'),
        'Old Name',
      )
      
      const originalUpdatedAt = user.updatedAt
      
      setTimeout(() => {
        user.updateName('New Name')
        
        expect(user.name).toBe('New Name')
        expect(user.updatedAt.getTime()).toBeGreaterThan(originalUpdatedAt.getTime())
      }, 1)
    })
    
    it('should not update if name is the same', () => {
      const user = User.create(
        UserId.create('user-123'),
        Email.create('test@example.com'),
        'Same Name',
      )
      
      const originalUpdatedAt = user.updatedAt
      
      user.updateName('Same Name')
      
      expect(user.updatedAt).toBe(originalUpdatedAt)
    })
  })
  
  describe('activation', () => {
    it('should activate inactive user', () => {
      const user = User.create(
        UserId.create('user-123'),
        Email.create('test@example.com'),
        'John Doe',
        false,
      )
      
      user.activate()
      
      expect(user.isActive).toBe(true)
    })
    
    it('should deactivate active user', () => {
      const user = User.create(
        UserId.create('user-123'),
        Email.create('test@example.com'),
        'John Doe',
        true,
      )
      
      user.deactivate()
      
      expect(user.isActive).toBe(false)
    })
  })
  
  describe('equality', () => {
    it('should be equal if IDs are the same', () => {
      const id = UserId.create('user-123')
      const user1 = User.create(id, Email.create('test1@example.com'), 'User 1')
      const user2 = User.create(id, Email.create('test2@example.com'), 'User 2')
      
      expect(user1.equals(user2)).toBe(true)
    })
    
    it('should not be equal if IDs are different', () => {
      const user1 = User.create(
        UserId.create('user-123'),
        Email.create('test@example.com'),
        'User 1',
      )
      const user2 = User.create(
        UserId.create('user-456'),
        Email.create('test@example.com'),
        'User 2',
      )
      
      expect(user1.equals(user2)).toBe(false)
    })
  })
  
  describe('persistence', () => {
    it('should convert to persistence format', () => {
      const user = User.create(
        UserId.create('user-123'),
        Email.create('test@example.com'),
        'John Doe',
      )
      
      const persistence = user.toPersistence()
      
      expect(persistence).toEqual({
        id: 'user-123',
        email: 'test@example.com',
        name: 'John Doe',
        isActive: true,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      })
    })
    
    it('should reconstruct from persistence', () => {
      const persistenceData = {
        id: 'user-123',
        email: 'test@example.com',
        name: 'John Doe',
        isActive: true,
        createdAt: new Date('2023-01-01'),
        updatedAt: new Date('2023-01-02'),
      }
      
      const user = User.fromPersistence(persistenceData)
      
      expect(user.id.value).toBe('user-123')
      expect(user.email.value).toBe('test@example.com')
      expect(user.name).toBe('John Doe')
      expect(user.isActive).toBe(true)
      expect(user.createdAt).toEqual(new Date('2023-01-01'))
      expect(user.updatedAt).toEqual(new Date('2023-01-02'))
    })
  })
})
