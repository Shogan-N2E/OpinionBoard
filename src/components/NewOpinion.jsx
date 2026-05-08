import { useActionState, use } from "react";

import { OpinionsContext } from "../store/opinions-context";
import Submit from "./submit";

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);

  async function shareOpinionAction(prevState, formData){
    const title = formData.get("title");
    const body = formData.get("body");
    const userName = formData.get("userName");

    let errors = [];

    if(title.trim().length < 5){
      errors.push("Title must be at least 5 characters long");
    }

    if(body.trim().length < 10 || body.trim().length > 300){
      errors.push("Opinion must be at least 10 characters long and no more than 300 characters");
    }

    if(!userName.trim()){
      errors.push("User name is required");
    }

    if(errors.length > 0){
      return{ errors, enterValues:
        { title,
          body,
          userName
        }
      }
    }

    await addOpinion({ title, body, userName });
    return { errors: null }
    
  }

  const [formState, formAction] = useActionState(shareOpinionAction, { errors: null });

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input type="text" id="userName" name="userName" defaultValue={formState.enterValues?.userName} />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" defaultValue={formState.enterValues?.title} />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea id="body" name="body" rows={5} defaultValue={formState.enterValues?.body}></textarea>
        </p>

        {formState.errors && < ul className="errors">
          {formState.errors.map((error, index) => <li key={index}>{error}</li>)}
        </ul>}

        <Submit />
       
      </form>
    </div>
  );
}
