import { observer } from "mobx-react-lite"
import CVStore from "../../store/CV";
import '../../shared/styles/Input.css';

const ProjDescribe = () =>{
    return(
        <textarea
        className="mb-5"
        value={CVStore.proj[CVStore.id_proj]?.[1] || ''}
        onChange={(e)=>CVStore.proj[CVStore.id_proj][1] = e.target.value}
        placeholder="Project Description"></textarea>
    );
}
export default observer(ProjDescribe);