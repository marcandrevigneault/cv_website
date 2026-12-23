'use client'

import { useEffect, useRef, useState } from 'react'
import { company, type TeamCV, type TeamMember } from '@/content/site'
import SocialLinks from '@/components/SocialLinks'

function Avatar({ member }: { member: TeamMember }) {
  if (!member.photo) return <span className="avatar" aria-hidden="true">{member.initials}</span>
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="avatar" src={member.photo} alt="" width={88} height={88} />
}

function Role({ member, showCompany = false }: { member: TeamMember; showCompany?: boolean }) {
  return (
    <>
      <p className="role">{member.role}{showCompany && `, ${company.name}`}</p>
      {member.credentials && <p className="credentials">{member.credentials}</p>}
    </>
  )
}

function ProfileButton({ member, onOpen }: { member: TeamMember; onOpen: (member: TeamMember) => void }) {
  return (
    <button
      className="profile-button"
      type="button"
      aria-haspopup="dialog"
      aria-label={member.photo ? `Enlarge photo of ${member.name}` : `View profile of ${member.name}`}
      onClick={() => onOpen(member)}
    >
      <Avatar member={member} />
      <svg aria-hidden="true" viewBox="0 0 20 20" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="8" cy="8" r="5.5" />
        <path d="m12 12 5.5 5.5M5 8h6M8 5v6" />
      </svg>
    </button>
  )
}

export default function Team({ members }: { members: TeamMember[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const profileRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<TeamCV | null>(null)
  const [profile, setProfile] = useState<TeamMember | null>(null)

  useEffect(() => {
    if (open) dialogRef.current?.showModal()
  }, [open])
  useEffect(() => {
    if (profile) profileRef.current?.showModal()
  }, [profile])
  // Reset on dismissal. The browser's delayed close event can arrive after a
  // visitor has already opened the same profile again.
  const close = () => {
    dialogRef.current?.close()
    setOpen(null)
  }
  const closeProfile = () => {
    profileRef.current?.close()
    setProfile(null)
  }

  return (
    <>
      <ul className="team-list">
        {members.map((m) => (
          <li className="person" key={m.id}>
            <div className="person-head">
              <ProfileButton member={m} onOpen={setProfile} />
              <SocialLinks name={m.name} linkedin={m.linkedin} github={m.github} />
            </div>
            <div>
              <b>{m.name}</b>
              <Role member={m} />
            </div>
            {'specialties' in m ? (
              <ul className="specialties">
                {m.specialties.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : (
              <button type="button" className="open" aria-label={`View CV for ${m.name}`} aria-haspopup="dialog" onClick={() => setOpen(m)}>
                View CV
              </button>
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={profileRef}
        className="profile-preview"
        aria-labelledby="profile-name"
        onCancel={closeProfile}
        onClick={(e) => { if (e.target === e.currentTarget) closeProfile() }}
      >
        {profile && (
          <div className="profile-in">
            <div className="profile-head">
              <div>
                <h2 id="profile-name">{profile.name}</h2>
                <Role member={profile} />
              </div>
              <button type="button" className="cv-close" onClick={closeProfile}>Close</button>
            </div>
            <Avatar member={profile} />
            <SocialLinks name={profile.name} linkedin={profile.linkedin} github={profile.github} />
            {'specialties' in profile && (
              <ul className="specialties">
                {profile.specialties.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        )}
      </dialog>

      <dialog
        ref={dialogRef}
        className="cv"
        aria-labelledby="cv-name"
        onCancel={close}
        onClick={(e) => { if (e.target === dialogRef.current) close() }}
      >
        {open && (
          <div className="cv-in">
            <div className="cv-head">
              <ProfileButton member={open} onOpen={setProfile} />
              <div>
                <h2 id="cv-name">{open.name}</h2>
                <Role member={open} showCompany />
              </div>
              <button type="button" className="cv-close" onClick={close}>Close</button>
            </div>
            <p className="cv-summary">{open.summary}</p>
            <div>
              <h3>From software to hardware</h3>
              <ul className="cv-span">
                {open.span.map((s) => (
                  <li key={s.title}><b>{s.title}</b>{s.skills}</li>
                ))}
              </ul>
              <div className="cv-axis-bar" aria-hidden="true" />
              <div className="cv-axis" aria-hidden="true"><span>Code and models</span><span>Hardware that flies</span></div>
            </div>
            <div>
              <h3>Experience</h3>
              <ul className="cv-xp">
                {open.experience.map((x) => (
                  <li key={x.title}>
                    <span className="when">{x.when}</span>
                    <div><b>{x.title}</b><p>{x.description}</p></div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="cv-links">
              <SocialLinks name={open.name} linkedin={open.linkedin} github={open.github} />
              <a href={`mailto:${company.email}`}>{company.email}</a>
              {open.cvPdf && <a href={open.cvPdf} target="_blank" rel="noopener noreferrer">Full CV (PDF)</a>}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
