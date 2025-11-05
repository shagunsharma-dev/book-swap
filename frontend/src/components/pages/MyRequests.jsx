import React, { useEffect, useState } from 'react'
import api from '../../api/axios'


export default function MyRequests(){
const [incoming, setIncoming] = useState([])
const [outgoing, setOutgoing] = useState([])


const fetch = async () => {
const res = await api.get('/requests')
setIncoming(res.data.incoming || [])
setOutgoing(res.data.outgoing || [])
}


useEffect(()=>{ fetch() }, [])


const respond = async (id, status) => {
await api.put(`/requests/${id}`, { status })
fetch()
}


const cancel = async (id) => { await api.delete(`/requests/${id}`); fetch() }


return (
<div>
<h2>Incoming Requests</h2>
{incoming.length ? incoming.map(r => (
<div key={r._id} className="req">
<p><strong>{r.requester?.name}</strong> wants <em>{r.book?.title}</em></p>
<p className="muted">{r.message}</p>
<div className="row">
{r.status === 'pending' ? (
<>
<button onClick={()=>respond(r._id, 'accepted')}>Accept</button>
<button onClick={()=>respond(r._id, 'declined')}>Decline</button>
</>
) : <p className="muted">{r.status}</p>}
</div>
</div>
)) : <p>No incoming requests.</p>}


<h2>Outgoing Requests</h2>
{outgoing.length ? outgoing.map(r => (
<div key={r._id} className="req">
<p>You requested <em>{r.book?.title}</em> from <strong>{r.owner?.name}</strong></p>
<p className="muted">{r.message}</p>
<div className="row">
<p className="muted">{r.status}</p>
{r.status === 'pending' && <button onClick={()=>cancel(r._id)}>Cancel</button>}
</div>
</div>
)) : <p>No outgoing requests.</p>}
</div>
)
}