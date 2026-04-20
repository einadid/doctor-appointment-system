# Entity Relationship Diagram

## Entities:

1. **users** (Supabase Auth)
   - id (UUID, PK)
   - email
   - created_at

2. **profiles**
   - id (UUID, PK, FK -> users.id)
   - full_name
   - phone_number
   - gender
   - date_of_birth
   - role (patient/doctor/admin)
   - avatar_url
   - created_at
   - updated_at

3. **doctors**
   - id (UUID, PK)
   - user_id (UUID, FK -> profiles.id)
   - specialty
   - qualification
   - experience_years
   - consultation_fee
   - rating (decimal)
   - is_available

4. **patients**
   - id (UUID, PK)
   - user_id (UUID, FK -> profiles.id)
   - patient_id (unique string)
   - medical_history (text)

5. **appointments**
   - id (UUID, PK)
   - patient_id (UUID, FK)
   - doctor_id (UUID, FK)
   - appointment_date
   - appointment_time
   - status (pending/confirmed/cancelled/completed)
   - notes
   - created_at

6. **comments**
   - id (UUID, PK)
   - user_id (UUID, FK)
   - doctor_id (UUID, FK)
   - content
   - created_at

7. **likes**
   - id (UUID, PK)
   - user_id (UUID, FK)
   - comment_id (UUID, FK)
   - is_like (boolean - true: like, false: dislike)

8. **ratings**
   - id (UUID, PK)
   - user_id (UUID, FK)
   - doctor_id (UUID, FK)
   - rating (1-5)
   - review
   - created_at